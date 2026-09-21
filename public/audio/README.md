# Wolayttatto Audio Directory (`/public/audio/`)

This directory contains the audio pronunciation assets for the **Learn Wolayttatto** micro-learning component (`src/components/LearnWolayttatto.jsx`).

## Audio Asset File Naming

Place studio-recorded `.mp3` files matching the exact filenames below:

| Word | Script | Filename | Expected Path |
| :--- | :--- | :--- | :--- |
| **Saro** | ሳሮ | `saro.mp3` | `/audio/saro.mp3` |
| **Yoo Yoo Gifaataa** | ዮ ዮ ጊፋታ | `yoo_yoo_gifaataa.mp3` | `/audio/yoo_yoo_gifaataa.mp3` |
| **Aaro** | ኣሮ | `aaro.mp3` | `/audio/aaro.mp3` |
| **Woday** | ዎዳይ | `woday.mp3` | `/audio/woday.mp3` |
| **Poo’uwa** | ፖኡዋ | `poouwa.mp3` | `/audio/poouwa.mp3` |
| **Bacho** | ባቾ | `bacho.mp3` | `/audio/bacho.mp3` |

## Audio File Specifications
- **Format:** MP3 (MPEG-1 Audio Layer 3) or AAC/WAV
- **Sampling Rate:** 44.1 kHz or 48 kHz
- **Bitrate:** 128 kbps – 192 kbps, stereo or mono
- **Duration:** 1.5 – 3.0 seconds per word (including natural decay)
- **Normalization:** -14 LUFS to -16 LUFS for consistent volume

## Fallback Mechanism
If any of the above MP3 files are missing or encounter network 404s, `LearnWolayttatto.jsx` automatically activates its built-in **Web Audio API Harmonic Synthesizer**, generating a calibrated Ethiopian pentatonic tonal sequence. This ensures that the sound-wave visualizers, playback states, and progress tracking remain 100% functional even before studio assets are deployed.
