# Speech to Braille Converter

This is a simple web application built with React that converts spoken English into text and its corresponding Grade 1 Braille equivalent in real-time.

### Features
- Real-time Speech-to-Text: Captures your voice and transcribes it into plain text.

- Instant Braille Conversion: Automatically converts the transcribed text into Braille characters as you speak.

- Simple Controls: Easy-to-use buttons to Start ("Convert"), Stop, and Reset the transcription.

- Copy to Clipboard: Quickly copy either the plain text or the Braille output with a single click.

- Status Indicator: Clearly shows whether the app is currently "Listening..." or "Not listening...".

- Browser Support Check: Notifies the user if their browser does not support the Web Speech API.

### Tech Stack
- React: Used for building the user interface and managing state.

- Tailwind CSS: For all styling and layout.

- react-speech-recognition: A React hook that simplifies the use of the Web Speech API for speech-to-text.

- Web Speech API: The browser-based API that powers the speech recognition.

### How to Use

1. Open the app in a supported browser (like Google Chrome).
2. Click the "Convert" button. Your browser will ask for permission to use your microphone. You must allow it for the app to work.
3. Start speaking. The status will change to "Listening...".
4. View the output. As you speak, your words will appear in the "Text" section, and the corresponding Braille will appear in the "Braille Output" section.
5. Click "Stop" to manually stop the recognition.
6. Click "Reset" to clear the current text and Braille from the screen.
7. Click the 📋 emoji next to either output to copy it to your clipboard.

### Note on Code
The `BrailleScript.json` file provides the mappings for lowercase letters, uppercase letters (which are prefixed with the Braille capital sign ⠠), numbers, and common punctuation.

### Clone the repository:

```
git clone https://github.com/ambth1216/SpeechToBraille.git
```