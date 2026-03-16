# Gesture ≠ Control

**Date:** March 16, 2026  
**Student Name:** Shuyu Shang  
**AI Collaborator:** Gemini (Generative AI)

---

## 1. Introduction (Concept)
**Gesture ≠ Control** is an experimental interactive installation created with p5.js and ml5.js. Unlike traditional interfaces where gestures act as direct commands, this system treats user movement as a "disturbance." 

The project explores the non-linear relationship between human presence and digital ecosystems. As you move, you increase the system's "stress," causing the particles to transition from calm, organic drifting to chaotic avoidance and jittering.

---

## 2. Operation Manual
To interact with the system, ensure your camera is enabled and follow these steps:

* **Initialize:** Wait for the "status" text to clear, indicating the HandPose model is ready.
* **The Shadow:** You will see a low-opacity reflection of yourself in the background. This represents your physical presence in the digital space.
* **The Monitor:** Look at the top-right corner to see the system's "perception"—a red skeletal tracking of your hand.
* **Interaction:** * **Stay Still:** Particles will drift calmly around the screen.
    * **Move Slowly:** Particles will begin to notice you and subtly shift.
    * **Rapid Waving:** The system "stress" will spike. Particles will turn bright red, jitter violently, and actively flee from your hand's position.
* **Recovery:** Stop moving to let the system "cool down" and return to its equilibrium.

---

## 3. Acknowledgments & References

### Technical References
* **ml5.js**: HandPose pre-trained model for real-time tracking. [https://ml5js.org/](https://ml5js.org/)
* **p5.js**: The core library for creative coding and rendering. [https://p5js.org/](https://p5js.org/)
* **Nature of Code**: Inspiration for steering behaviors and autonomous agents by Daniel Shiffman. [https://natureofcode.com/](https://natureofcode.com/)

### Theoretical Inspiration
* [cite_start]**Vera Molnar**: For the concept of "(Des) Ordres" and introducing "natural variation" into rigid grids[cite: 43, 77, 127].
* **David Rokeby**: For theories on non-linear interaction and the "interface as content."
* [cite_start]**10 PRINT**: For the exploration of randomness and algorithmic logic[cite: 44, 114, 128].
