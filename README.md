# 🐉 The Oracle's Board: TableTop RPG Mission Recommender 🔮

Welcome, Adventurer! You have stumbled upon **The Oracle's Board**, an ancient (yet shockingly modern) divination tool used by Guild Masters to match adventurers with bounties that perfectly suit their unique skills and past exploits.

This project is a fully client-side, single-page application (SPA) that uses **Machine Learning in the browser** to generate highly personalized recommendations for Tabletop RPG missions.

---

## 📜 The Legend (Features)
*   **🧠 Local Divination (TensorFlow.js)**: The Oracle doesn't need to consult distant cloud servers. It uses a Neural Network (via `@tensorflow/tfjs`) running directly in your browser's Web Worker to learn player preferences and predict their next favorite adventure.
*   **⚔️ Character Sheets**: Select an adventurer from the guild, view their level, and inspect their Chronicle of Past Deeds (powered by `sessionStorage`).
*   **📜 The Bounty Board**: Browse a vast catalog of procedurally generated missions featuring varying themes (Combat, Stealth, Diplomacy), difficulty levels, rewards, and menacing monsters.
*   **🎨 True TTRPG Aesthetic**: No generic modern buttons here! The UI is crafted with pure CSS to simulate wooden tavern boards, worn parchment, glowing magical auras, and runic typography.
*   **🛠️ Robust Architecture**: Built on a solid Model-View-Controller (MVC) pattern and a Publisher/Subscriber event bus.

---

## 🛠️ The Guild's Toolkit (Tech Stack)
*   **Vanilla JS (ES6+ Modules)**: No build tools, no webpack, no magic—just pure, untamed JavaScript.
*   **TensorFlow.js**: Client-side Machine Learning.
*   **Vitest & jsdom**: For rigorously testing the Oracle's logic.
*   **CSS3 & Google Fonts**: For the immersive, image-free textures and typography.

---

## 🚀 Embark on the Quest (Getting Started)

Do you wish to run the Oracle on your local machine? Follow these ancient steps:

### 1. Gather Your Party
Clone the repository to your local tavern (machine):
```bash
git clone https://github.com/Zardakus/TableTopRPGMissionsRec.git
cd TableTopRPGMissionsRec
```

### 2. Prepare the Ritual
Install the necessary components (this requires Node.js):
```bash
npm install
```

### 3. Cast the Spell
Start the local divination server:
```bash
npm start
```
*The spell will automatically open your default browser to `localhost:3000`.*

---

## 🧪 Testing the Magic
The Oracle's logic is heavily guarded by unit tests to ensure prophecies remain accurate. To run the test suite:
```bash
npm run test
```
*All tests run locally in a simulated browser environment using Vitest and jsdom.*

---

## 🔮 How the Divination Works (Machine Learning)
1. **The Ritual Begins**: When you click "Consult the Oracle", the main thread offloads the heavy lifting to a background Web Worker.
2. **Encoding the Runes**: Mission data (Continuous values like Difficulty, and Categorical values like Monster Type) are mathematically normalized and One-Hot Encoded.
3. **Training the Mind**: A Sequential Neural Network with three dense hidden layers is trained on the fly using the selected player's history.
4. **The Prophecy**: When you "Cast Divination", the trained model evaluates all unplayed missions and outputs a compatibility score from 0.0 to 1.0, sorting the Bounty Board to show the perfect mission at the top!

---

*May your rolls be high and your adventures legendary!* 🎲
