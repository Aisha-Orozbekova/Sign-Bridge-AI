# SignBridge AI

A two-way translator for people who can't hear or speak. Built by **Hussers Team** for the STEM Youth Innovation Project (Bishkek, 2026–2027).

**Live prototype:** https://aisha-orozbekova.github.io/Sign-Bridge-AI/
**Project website (3D bracelet):** https://aisha-orozbekova.github.io/Sign-Bridge-AI/site/

## What it does

- **Signs → text and voice.** The camera tracks the hands and recognizes signs, one or two hands at a time. The phone says the sentence out loud.
- **Speech → subtitles.** The other person talks, and their words appear on the screen (Russian, English, Kyrgyz).
- **Text → voice.** Type a message and the app speaks it.
- **Quick phrases** for emergencies: "I need help", "Please call an ambulance".

> The current demo uses MediaPipe's built-in gestures as placeholder signs. Next step: train our own model on real signs used in Kyrgyzstan.

## How it works

```
Camera → MediaPipe (21 hand points) → sign model → words → sentence → voice
Microphone → browser speech recognition → subtitles
(optional) Phone → Bluetooth → ESP32 bracelet → vibration
```

## Tech

- HTML, CSS, JavaScript, hosted on GitHub Pages
- MediaPipe Tasks Vision (gesture recognizer, runs in the browser)
- Web Speech API (speech-to-text and text-to-speech)
- Planned: TensorFlow.js sign model, LLM sentence builder, ESP32 vibration bracelet (Arduino, BLE)

## How to run

Open the live link in Chrome and allow camera access. The camera works only over HTTPS (GitHub Pages) or on localhost.

## Team

- Orozbekova Aisha
- Al Havari Abdullah
- Sharshenbekova Aitumar
- Imran
- Ishkan

Mentor: Bekzod
