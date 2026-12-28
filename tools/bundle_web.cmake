# Copies the built site into the desktop app and signs the result (locally:
# macOS won't run a changed bundle on a stale signature).
if(NOT EXISTS "${FROM}/index.html")
    message(FATAL_ERROR "No site build in ${FROM}: run `npm run build` in web/ first")
endif()
file(REMOVE_RECURSE "${BUNDLE}/Contents/Resources/web")
file(COPY "${FROM}/" DESTINATION "${BUNDLE}/Contents/Resources/web")
execute_process(COMMAND codesign --force --sign - "${BUNDLE}" RESULT_VARIABLE failed ERROR_VARIABLE why)
if(failed)
    message(FATAL_ERROR "codesign: ${why}")
endif()
