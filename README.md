# Random Notes

A Chrome extension prototype for writing a note in a new tab.

## Recordings

These clips show the prototype running in Chrome for Testing on Linux. The green captions explain the keystrokes.

**Save and reopen a note.** Wait for **Ready to type**, write a note, and press Enter. The note stays in the profile when you close the tab.

![Saving a launch checklist reminder and finding it in Open notes from a fresh tab](recordings/capture.gif)

<details>
<summary>What happens if I type immediately after Ctrl+T?</summary>

The recording sends `pinecone` as soon as the tab opens. The editor receives only the last few letters. Enter saves exactly what appears in the field.

![Typing pinecone before the editor has focus and saving only the received letters](recordings/early-typing.gif)

</details>

## Try it

1. Clone the repo or download and extract the [source ZIP](https://github.com/bcbogdan/random-notes/archive/refs/heads/main.zip).
2. In a test Chrome profile, open `chrome://extensions`, enable **Developer mode**, and choose **Load unpacked**. Select the `prototype` directory.
3. Open a new tab with **Ctrl+T** (**⌘T** on Mac). Wait for **Ready to type**, write a sample note, and press **Enter**.
4. Close the tab. Open another one and select **Open notes** to find the saved text.

**Use sample text only.** Chrome initially focuses the address bar. Typing before the editor is ready can lose characters or send them to search suggestions. Removing the extension deletes its local notes and restores the previous new-tab behavior.

## Controls

| Action | Result |
| --- | --- |
| Enter | Save text in the current Chrome profile. A full HTTP or HTTPS address opens instead. |
| Save note | Save the text, even when it’s a URL. |
| Shift+Enter | Send the text to Chrome’s default search engine without saving it. |
| Ctrl+Shift+Y or ⌘⇧Y | Open the editor directly if the shortcut is available. Check `chrome://extensions/shortcuts` to change it. |

The [product spec](spec.md) also proposes note expiry, meeting documents, and a Markdown editor. This prototype focuses on keyboard capture and local storage.
