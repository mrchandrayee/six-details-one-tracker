# Six Details. One Tracker. — Order Tracking UI

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/six-details-one-tracker/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete responsive, interactive HTML/CSS/JavaScript recreation of the 86.7-second uploaded screen recording.

## Six details from the video

1. **Arrival time — A range, not a clock.** The tracker shows `12–15 min`, with “Usually by 7:42 PM · updated live”. The principle: a short range is easier to read and remains useful if the estimate changes.
2. **The journey — Show the whole trip.** Four steps: Confirmed, Preparing, On the way, Delivered. The active step pulses; the video calls out “3 of 4”.
3. **Live map — Let them watch it move.** A route map shows the courier moving live, with `1.2 km` left. The demo includes a button to advance the marker.
4. **The courier — A name at the door.** Marco, rating `4.9`, vehicle `Honda PCX`, plate `7KX 203`, plus call/message actions. The video emphasizes name, plate and rating before the knock.
5. **The receipt — Fold what can wait.** Compact one-row summary: `3 items · $24.80`. Tap to expand the itemized receipt.
6. **Your note — Say it back.** The instruction “Leave at the door, please don't ring” is visible with “Photo on arrival” and an Edit action.

The video end slate summarizes the six details as:
- Arrival time — 12–15 min left, not 7:42 PM
- The journey — 4 steps, the current one pulses
- Live map — courier moves live, 1.2 km left
- The courier — name, plate and rating on screen
- The receipt — folded to one row, 3 items · $24.80
- Your note — instructions shown back, with Edit

## Run locally

No dependencies or build step:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Files

- `index.html` — order tracker structure and all six detail sections
- `styles.css` — responsive dark UI, map drawing, progress and motion
- `app.js` — timeline updates, moving courier marker, expandable receipt, editable delivery note and demo contact actions

## Accuracy note

The uploaded video is a screen-design walkthrough, not a full original HTML/CSS/JavaScript source listing. This project is a complete runnable recreation of the visible UI and interactions. It uses the exact visible example data and labels from the video. The courier movement, status updates, call/message buttons, and note editing are local front-end demonstrations; there is no real GPS feed, courier API, phone call, or messaging backend.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
