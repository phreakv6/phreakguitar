// PhreakGuitar Desktop: the website's interface in a window, the rig native.
// The page finds window.__JUCE__ and uses web/src/nativerig.ts, whose
// requests arrive here as calls to the native function "phreak".

#include "NativeRig.h"

#include <juce_gui_extra/juce_gui_extra.h>

namespace
{
using Web = juce::WebBrowserComponent;

juce::File siteFolder()
{
    return juce::File::getSpecialLocation (juce::File::currentApplicationFile)
        .getChildFile ("Contents/Resources/web");
}

juce::String mimeType (const juce::String& extension)
{
    static const std::map<juce::String, juce::String> types {
        { ".html", "text/html" },        { ".js", "text/javascript" }, { ".mjs", "text/javascript" },
        { ".css", "text/css" },          { ".json", "application/json" }, { ".wasm", "application/wasm" },
        { ".svg", "image/svg+xml" },     { ".png", "image/png" },      { ".jpg", "image/jpeg" },
        { ".webp", "image/webp" },       { ".ico", "image/x-icon" },   { ".woff", "font/woff" },
        { ".woff2", "font/woff2" },      { ".ttf", "font/ttf" },       { ".otf", "font/otf" },
        { ".wav", "audio/wav" },
    };
    const auto found = types.find (extension.toLowerCase());
    return found != types.end() ? found->second : "application/octet-stream";
}

// The player's cab recordings: listed at /__irs, served at /__irs/<file>, as
// the dev server does (web/vite.config.ts). They stay on this Mac: most may
// not be passed on, so none are in the repository or on the site.
juce::File cabFolder()
{
    return juce::File::getSpecialLocation (juce::File::userMusicDirectory).getChildFile ("PhreakGuitar/IRs");
}

Web::Resource cabList()
{
    juce::Array<juce::var> names;
    auto files = cabFolder().findChildFiles (juce::File::findFiles | juce::File::ignoreHiddenFiles, false, "*.wav");
    files.sort();
    for (const auto& f : files)
        names.add (f.getFileName());
    const auto json = juce::JSON::toString (names).toStdString();
    const auto* bytes = reinterpret_cast<const std::byte*> (json.data());
    return { { bytes, bytes + json.size() }, "application/json" };
}

std::optional<Web::Resource> siteFile (const juce::String& url)
{
    auto path = juce::URL::removeEscapeChars (url.upToFirstOccurrenceOf ("?", false, false));
    if (path == "/__irs")
        return cabList();
    const bool cab = path.startsWith ("/__irs/");
    if (cab)
        path = path.fromFirstOccurrenceOf ("/__irs/", false, false);
    const auto root = cab ? cabFolder() : siteFolder();
    const auto file = path == "/" ? root.getChildFile ("index.html")
                                  : root.getChildFile (path.trimCharactersAtStart ("/"));
    juce::MemoryBlock data;
    if (! file.isAChildOf (root) || ! file.existsAsFile() || ! file.loadFileAsData (data))
        return std::nullopt;
    const auto* bytes = static_cast<const std::byte*> (data.getData());
    return Web::Resource { { bytes, bytes + data.getSize() }, mimeType (file.getFileExtension()) };
}

/** The app's own page only: whatever loads here can drive the native side. */
class Page : public Web
{
public:
    explicit Page (const Options& options) : Web (options) {}

    bool pageAboutToLoad (const juce::String& url) override
    {
        if (url.startsWith (getResourceProviderRoot()) || url == "about:blank")
            return true;
        newWindowAttemptingToLoad (url);
        return false;
    }

    void newWindowAttemptingToLoad (const juce::String& url) override
    {
        if (url.startsWith ("https://") || url.startsWith ("http://"))
            juce::URL (url).launchInDefaultBrowser();
    }
};

class Content : public juce::Component
{
public:
    Content()
        : rig ([this] (juce::var event) { if (page != nullptr) page->emitEventIfBrowserIsVisible ("phreak", event); })
    {
        page = std::make_unique<Page> (
            Web::Options()
                .withKeepPageLoadedWhenBrowserIsHidden()
                .withNativeIntegrationEnabled()
                .withNativeFunction ("phreak", [this] (const juce::Array<juce::var>& args, Web::NativeFunctionCompletion done)
                {
                    const auto message = args.isEmpty() ? juce::var() : args[0];
                    if (message["type"].toString() == "save-file")
                        saveFile (message, std::move (done));
                    else if (message["type"].toString() == "open-file")
                        openFile (message, std::move (done));
                    else
                        rig.handle (message, std::move (done));
                })
                .withResourceProvider (siteFile));
        addAndMakeVisible (*page);
        setSize (1280, 860);
        page->goToURL (Web::getResourceProviderRoot());
    }

    void paint (juce::Graphics& g) override { g.fillAll (juce::Colour (0xff14110e)); }
    void resized() override { page->setBounds (getLocalBounds()); }

private:
    // Web views have no downloads: the page hands the file over instead.
    void saveFile (const juce::var& m, Web::NativeFunctionCompletion done)
    {
        const auto name = juce::File::createLegalFileName (m["name"].toString());
        chooser = std::make_unique<juce::FileChooser> (
            "Save", juce::File::getSpecialLocation (juce::File::userHomeDirectory).getChildFile ("Downloads").getChildFile (name));
        chooser->launchAsync (juce::FileBrowserComponent::saveMode | juce::FileBrowserComponent::canSelectFiles
                                  | juce::FileBrowserComponent::warnAboutOverwriting,
                              [text = m["text"].toString(), done] (const juce::FileChooser& c)
        {
            const auto file = c.getResult();
            done (file != juce::File() && file.replaceWithText (text));
        });
    }

    // Hands the page the file's name and contents, or null after a cancel.
    void openFile (const juce::var& m, Web::NativeFunctionCompletion done)
    {
        const auto patterns = "*" + m["extensions"].toString().replace (",", ";*");
        chooser = std::make_unique<juce::FileChooser> (m["title"].toString(), lastOpened, patterns);
        chooser->launchAsync (juce::FileBrowserComponent::openMode | juce::FileBrowserComponent::canSelectFiles,
                              [this, done] (const juce::FileChooser& c)
        {
            const auto file = c.getResult();
            if (file == juce::File())
                return done (juce::var());
            lastOpened = file.getParentDirectory();
            auto* reply = new juce::DynamicObject();
            const juce::var result (reply);
            juce::MemoryBlock data;
            if (file.getSize() > 64 * 1024 * 1024)
                reply->setProperty ("failed", file.getFileName() + " is too big to open here.");
            else if (! file.loadFileAsData (data))
                reply->setProperty ("failed", "Couldn't read " + file.getFileName() + ".");
            else
            {
                reply->setProperty ("name", file.getFileName());
                reply->setProperty ("data", juce::Base64::toBase64 (data.getData(), data.getSize()));
            }
            done (result);
        });
    }

    juce::File lastOpened = juce::File::getSpecialLocation (juce::File::userMusicDirectory);
    std::unique_ptr<juce::FileChooser> chooser;
    std::unique_ptr<Page> page;
    NativeRig rig; // last: stops before the page goes
};

class Window : public juce::DocumentWindow
{
public:
    Window() : DocumentWindow ("PhreakGuitar", juce::Colour (0xff14110e), allButtons)
    {
        setUsingNativeTitleBar (true);
        setContentOwned (new Content(), true);
        setResizable (true, false);
        setResizeLimits (480, 400, 10000, 10000);
        centreWithSize (getWidth(), getHeight());
        setVisible (true);
    }

    void closeButtonPressed() override { juce::JUCEApplication::getInstance()->systemRequestedQuit(); }
};

class App : public juce::JUCEApplication
{
public:
    const juce::String getApplicationName() override    { return JUCE_APPLICATION_NAME_STRING; }
    const juce::String getApplicationVersion() override { return JUCE_APPLICATION_VERSION_STRING; }
    bool moreThanOneInstanceAllowed() override          { return false; }
    void initialise (const juce::String&) override      { window = std::make_unique<Window>(); }
    void shutdown() override                            { window.reset(); }

private:
    std::unique_ptr<Window> window;
};
} // namespace

START_JUCE_APPLICATION (App)
