// The rig inside the desktop app: the same calls as Rig (rig.ts), answered
// by the native engine (src/app/NativeRig.cpp) instead of Web Audio. The
// page never opens an audio device itself here.

import type { AmpMessage } from './worklet/amp-processor.ts';
import type { AmpActivity, GlitchStats, LatencyEstimate, Meters, PedalActivity, RigApi, RigOptions } from './rig.ts';
import { looperStates, numPedalSlots, type LooperStatus } from './engine.ts';

interface Backend {
  emitEvent(id: string, payload: unknown): void;
  addEventListener(id: string, fn: (payload: never) => void): unknown;
}
const backend = (window as unknown as { __JUCE__?: { backend?: Backend } }).__JUCE__?.backend;

/** Whether this page runs in the desktop app. */
export const onDesktop = backend !== undefined;

// JUCE's calling convention for native functions (its own helper module,
// juce-framework-frontend, does the same).
const waiting = new Map<number, (result: unknown) => void>();
let lastCall = 0;
backend?.addEventListener('__juce__complete', ({ promiseId, result }: { promiseId: number; result: unknown }) => {
  waiting.get(promiseId)?.(result);
  waiting.delete(promiseId);
});

type Failed = { failed?: string } | null;
async function call<T>(message: { type: string } & Record<string, unknown>): Promise<T> {
  const result = await new Promise<unknown>((resolve) => {
    waiting.set(++lastCall, resolve);
    backend!.emitEvent('__juce__invoke', { name: 'phreak', params: [message], resultId: lastCall });
  });
  const failed = (result as Failed)?.failed;
  if (failed) throw new Error(failed);
  return result as T;
}

export interface NativeDevices { inputs: string[]; outputs: string[] }
export const nativeDevices = (): Promise<NativeDevices> => call({ type: 'devices' });

/** Saves a text file where the player chooses; false if they cancel. */
export const nativeSaveFile = (name: string, text: string): Promise<boolean> => call({ type: 'save-file', name, text });

/** Asks for a file with one of these extensions ('.wav,.aif'); null if they cancel.
 *  A web view only opens a file input's dialog straight after a click, which
 *  choosing from a menu isn't. */
export async function nativeOpenFile(title: string, extensions: string): Promise<File | null> {
  const got = await call<{ name: string; data: string } | null>({ type: 'open-file', title, extensions });
  if (!got) return null;
  return new File([Uint8Array.from(atob(got.data), (c) => c.charCodeAt(0))], got.name);
}

interface NativeStatus {
  sampleRate: number; buffer: number;
  input: string; output: string; inputChannels: number;
  inputLatency: number; outputLatency: number; // frames
  dropouts: number;
}

type NativeMeters = Meters & {
  type: 'meters';
  pedalActivity: number[][]; ampActivity: number[]; ampPower: number; ampSupply: number;
  looper: Omit<LooperStatus, 'state'> & { state: number };
  probe?: { slot: number; node: string; samples: string };
  dry?: string;
};
type NativeEvent = NativeMeters | { type: 'devices' } | { type: 'restart' } | { type: 'stopped'; why: string };

/** What the app tells the page outside of a running rig's own reports. */
export const nativeEvents = {
  devicesChanged: () => {},
  /** The device changed under the rig: start it again. */
  restart: () => {},
  stopped: (_why: string) => {},
};
let current: NativeRig | null = null;
backend?.addEventListener('phreak', (e: NativeEvent) => {
  if (e.type === 'meters') current?.report(e);
  else if (e.type === 'devices') nativeEvents.devicesChanged();
  else if (e.type === 'restart') nativeEvents.restart();
  else nativeEvents.stopped(e.why);
});

function toBase64(samples: Float32Array): string {
  const bytes = new Uint8Array(samples.buffer, samples.byteOffset, samples.byteLength);
  let s = '';
  for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(s);
}
function fromBase64(text: string): Float32Array {
  const s = atob(text);
  const bytes = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) bytes[i] = s.charCodeAt(i);
  return new Float32Array(bytes.buffer);
}

type LoadReply = { error?: string | null; latency: number; devices: string[] };

export class NativeRig implements RigApi {
  readonly ctx: RigApi['ctx'];
  onMeters: (m: Meters) => void = () => {};
  onLooper: (s: LooperStatus) => void = () => {};
  onPedalActivity: (slot: number, a: PedalActivity) => void = () => {};
  onProbe: (slot: number, node: string, samples: Float32Array) => void = () => {};
  onProbeSet: (slot: number, node: string, ok: boolean) => void = () => {};
  onAmpActivity: (a: AmpActivity) => void = () => {};

  private status: NativeStatus;
  private pedalDevices: string[][] = Array.from({ length: numPedalSlots }, () => []);
  private ampDevices: string[] = [];
  private engineLatencyFrames = 0;
  private cabOn = false;
  private dry: Float32Array = new Float32Array(4096);
  private tuning = false;
  private startedAt = performance.now();
  private dropoutsBefore = 0;
  private readonly statusTimer: number;

  private constructor(status: NativeStatus) {
    this.status = status;
    const rate = status.sampleRate;
    const decoder = new OfflineAudioContext(1, 1, rate);
    const started = performance.now();
    const ms = () => this.latency();
    this.ctx = {
      sampleRate: rate,
      get currentTime() { return (performance.now() - started) / 1000; },
      get baseLatency() { return ms().baseMs / 1000; },
      get outputLatency() { return ms().outputMs / 1000; },
      decodeAudioData: (bytes: ArrayBuffer) => decoder.decodeAudioData(bytes),
    };
    this.dropoutsBefore = status.dropouts;
    this.statusTimer = window.setInterval(() => {
      void call<NativeStatus>({ type: 'status' }).then((s) => { this.status = s; }, () => { /* switched off */ });
    }, 500);
  }

  static async start(opts: RigOptions): Promise<NativeRig> {
    const status = await call<NativeStatus>({
      type: 'start',
      input: opts.inputDeviceId ?? '', output: opts.outputDeviceId ?? '',
      channel: opts.inputChannel, buffer: opts.bufferFrames ?? 64, noInput: opts.noInput ?? false,
    });
    current = new NativeRig(status);
    return current;
  }

  async stop(): Promise<void> {
    clearInterval(this.statusTimer);
    if (current === this) current = null;
    await call({ type: 'stop' });
  }

  report(m: NativeMeters): void {
    m.pedalActivity.forEach((values, slot) => {
      const devices = this.pedalDevices[slot];
      if (values.length > 0 && devices.length === values.length)
        this.onPedalActivity(slot, { devices, values: Float32Array.from(values) });
    });
    if (m.ampActivity.length > 0 && this.ampDevices.length === m.ampActivity.length)
      this.onAmpActivity({
        devices: this.ampDevices, values: Float32Array.from(m.ampActivity), power: m.ampPower, supply: m.ampSupply,
      });
    if (m.probe) this.onProbe(m.probe.slot, m.probe.node, fromBase64(m.probe.samples));
    if (m.dry) this.dry = fromBase64(m.dry);
    this.onLooper({ ...m.looper, state: looperStates[m.looper.state] ?? 'off' });
    this.onMeters(m);
  }

  /** Messages are answered in order; the ones without a reply are fire
      and forget (they can only fail once the rig is off). */
  private send(message: AmpMessage | { type: 'cab' | 'sample' | 'tuner' | 'channel' } & Record<string, unknown>): Promise<unknown> {
    return call<unknown>(message as { type: string } & Record<string, unknown>).catch(() => null);
  }
  private sendForLatency(message: AmpMessage): void {
    void this.send(message).then((r) => { if (r) this.engineLatencyFrames = (r as { latency: number }).latency; });
  }

  private load(message: { type: string } & Record<string, unknown>): Promise<LoadReply> {
    return call<LoadReply>(message)
      .catch((err: Error) => ({ error: err.message, latency: this.engineLatencyFrames, devices: [] }));
  }

  get hasInput(): boolean { return this.status.input !== ''; }
  inputChannelCount(): number { return this.status.inputChannels; }
  inputLabel(): string { return this.status.input; }

  /** Only the channel: another device means starting the rig again. */
  async setInput(_deviceId: string | undefined, channel: number): Promise<void> {
    await this.send({ type: 'channel', channel });
  }
  setOutputDevice(): Promise<void> { return Promise.reject(new Error('start the rig again for another output')); }

  playSample(samples: Float32Array | null): void {
    void this.send({ type: 'sample', data: samples ? toBase64(samples) : '' });
  }

  startTuner(): { getFloatTimeDomainData(out: Float32Array): void } {
    if (!this.tuning) {
      this.tuning = true;
      this.dry = new Float32Array(4096);
      void this.send({ type: 'tuner', on: true });
    }
    return { getFloatTimeDomainData: (out) => out.set(this.dry.subarray(0, out.length)) };
  }
  stopTuner(): void {
    this.tuning = false;
    void this.send({ type: 'tuner', on: false });
  }

  setParam(id: number, value: number): void { void this.send({ type: 'param', id, value }); }
  setTone(treble: number, mid: number, bass: number): void { void this.send({ type: 'tone', treble, mid, bass }); }

  async loadPedal(slot: number, netlist: string, knobs: number[]): Promise<string | null> {
    const r = await this.load({ type: 'pedal-load', slot, netlist, knobs });
    this.engineLatencyFrames = r.latency;
    if (!r.error) this.pedalDevices[slot] = r.devices;
    return r.error ?? null;
  }
  unloadPedal(slot: number): void {
    this.pedalDevices[slot] = [];
    this.sendForLatency({ type: 'pedal-unload', slot });
  }
  setPedalEnabled(slot: number, on: boolean): void { this.sendForLatency({ type: 'pedal-enable', slot, on }); }
  setPedalControl(slot: number, index: number, value: number): void {
    void this.send({ type: 'pedal-control', slot, index, value });
  }
  movePedal(from: number, to: number): void {
    const [moved] = this.pedalDevices.splice(from, 1);
    this.pedalDevices.splice(to, 0, moved);
    this.sendForLatency({ type: 'pedal-move', from, to });
  }
  setProbe(slot: number, node: string | null): void {
    void this.send({ type: 'pedal-probe', slot, node: node ?? '' })
      .then((r) => this.onProbeSet(slot, node ?? '', (r as { ok: boolean } | null)?.ok ?? false));
  }

  async loadAmp(netlist: string, knobs: number[]): Promise<string | null> {
    const r = await this.load({ type: 'amp-load', netlist, knobs });
    this.engineLatencyFrames = r.latency;
    if (!r.error) this.ampDevices = r.devices;
    return r.error ?? null;
  }
  unloadAmp(): void {
    this.ampDevices = [];
    void this.send({ type: 'amp-unload' });
  }
  setAmpControl(index: number, value: number): void { void this.send({ type: 'amp-control', index, value }); }

  // One engine holds every effect here, so the browser's stages don't matter.
  setFxEnabled(fx: number, on: boolean): void { void this.send({ type: 'fx-enable', fx, on }); }
  setFxControl(fx: number, index: number, value: number): void { void this.send({ type: 'fx-control', fx, index, value }); }

  looperEnable(on: boolean): void { void this.send({ type: 'looper-enable', on }); }
  looperCommand(cmd: number): void { void this.send({ type: 'looper-cmd', cmd }); }
  looperGain(gain: number): void { void this.send({ type: 'looper-gain', gain }); }

  setCab(ir: AudioBuffer | null): void {
    this.cabOn = ir !== null;
    const channels = ir
      ? Array.from({ length: Math.min(2, ir.numberOfChannels) }, (_, c) => toBase64(ir.getChannelData(c)))
      : null;
    void this.send({ type: 'cab', channels, sampleRate: ir?.sampleRate ?? 0 });
  }
  get cabEnabled(): boolean { return this.cabOn; }

  latency(): LatencyEstimate {
    const ms = (frames: number) => (frames / this.status.sampleRate) * 1000;
    return {
      baseMs: ms(this.status.buffer),
      outputMs: ms(this.status.outputLatency),
      inputMs: this.hasInput ? ms(this.status.inputLatency) : null,
      engineMs: ms(this.engineLatencyFrames),
    };
  }

  async measureLoopback(): Promise<number> {
    const { samples } = await call<{ samples: number }>({ type: 'loopback' });
    return (samples / this.status.sampleRate) * 1000;
  }

  /** Counted by macOS itself, not estimated. */
  glitchStats(): GlitchStats {
    return {
      dropouts: Math.max(0, this.status.dropouts - this.dropoutsBefore),
      runningSeconds: (performance.now() - this.startedAt) / 1000,
    };
  }
  resetGlitchStats(): void {
    this.dropoutsBefore = this.status.dropouts;
    this.startedAt = performance.now();
  }

  capture(): Promise<never> { return Promise.reject(new Error('captures are for the dev server')); }
}
