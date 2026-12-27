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

## What's new (Dec 2026)

- **Sentences from signs:** show several signs, lower your hands, and SignBridge builds a full sentence (for example PHARMACY · WHERE → "Where is the pharmacy?"). The signer checks or edits it before it is spoken.
- **Word pad** for words the sign model doesn't know yet
- **Conversation view:** spoken sentences and subtitles in one chat
- **Help mode:** big SOS button and quick phrases shown in large letters
- **Installable app (PWA):** "Install" / "Add to Home screen" on Android
- New mobile-first design; the project website now focuses on the translator and its impact

## Hardware (optional bracelet)

Files in [`hardware/`](hardware/):

- `wiring-diagram.png` — wiring of the ESP32-C3, 100 mA LiPo charger, protected LiPo battery, SS14 protection diode, switch and vibration motor (signal on GPIO 3)
- `bracelet-case.3mf` — 3D-printable case and lid (PETG, prints without supports)

⚠️ The bracelet has a LiPo battery. Have someone qualified check the circuit before it is built or worn.

## Design

The look comes from shyrdak, Kyrgyz felt carpets where one shape is cut in two colours: two people, two languages, one conversation. The hands and icons in `assets/art.svg` are drawn for SignBridge. Fonts: Unbounded and Onest (SIL Open Font License).

## Previous versions

The first version (single signs, bracelet-first website) is kept in [`v1/`](v1/):

- Translator v1: https://aisha-orozbekova.github.io/Sign-Bridge-AI/v1/
- Website v1: https://aisha-orozbekova.github.io/Sign-Bridge-AI/v1/site/
- Translator v2: https://aisha-orozbekova.github.io/Sign-Bridge-AI/v2/
- Website v2: https://aisha-orozbekova.github.io/Sign-Bridge-AI/v2/site/
