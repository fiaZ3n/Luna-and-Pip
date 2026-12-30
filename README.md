# Luna & Pip

> A little chaos, a lot of code, and one very confident robot.

**Luna & Pip** is an interactive animated comic built with Three.js. It follows Luna, an introverted computer science student with a wonderfully messy room, and Pip, her deadpan robotic companion.

Meet the characters, explore their world, and even direct your own animated episode.

## Features

- **Interactive characters:** Experiment with Luna's 16 expressions and Pip's different moods.
- **Explore the room:** Discover the details through a scroll-driven camera and interactive room tour.
- **Pip's perspective:** See the world through his robot visor.
- **Episode player:** Watch the pilot, *They Can See You*, in one continuous camera shot.
- **Animation studio:** Write your own dialogue, assign character emotions, and choose camera movements.
- **Live controls:** Pause playback, switch to slow motion, experiment with camera angles, and change Luna's hairstyle.
- **Responsive layout:** Designed for desktop and mobile browsers, with reduced-motion support.

## How It Works

Rather than using prerecorded clips or character sprites, the site generates its illustrated world in real time.

Custom vector-like geometry creates the comic panels, characters and brush-like outlines. Multiple depth layers produce parallax, while interpolated expressions and camera transitions bring the scene to life.

## Write Your Own Episode

The built-in script editor accepts dialogue in this format:

```text
luna nervous (zoom in): Is someone at the door?
pip sure (whip pan): Probably.
luna annoyed (ots): Very helpful.
pip oh (side track): Oh.
```

Each line specifies a character, an expression, an optional camera movement, and dialogue.

Available camera moves include pans, whip pans, side tracks, curved tracks, POV, over-the-shoulder shots, crane-outs and zooms.

## Tech Stack

- HTML5 and CSS3
- Vanilla JavaScript
- Three.js / WebGL
- Canvas 2D
- GitHub Pages

No backend or package installation is required.

## Project Structure

| File | Purpose |
| --- | --- |
| `index.html` | Website layout, styling and studio interface |
| `pen.js` | Procedural shapes, brush strokes and geometry |
| `room.js` | Illustrated environment and layered props |
| `cast.js` | Character designs, poses and expressions |
| `scene.js` | Rendering, camera choreography, dialogue and interactions |
| `.nojekyll` | Static site deployment configuration |

## Run Locally

```bash
git clone https://github.com/fiaZ3n/Luna-and-Pip.git
cd Luna-and-Pip
python3 -m http.server 8000
```

Open http://localhost:8000 in a modern WebGL-enabled browser.

## Website

https://fiaz3n.github.io/Luna-and-Pip/

## Creator

Created by [Afia Fahmida](https://github.com/fiaZ3n).

An experiment in combining programming, visual storytelling, and interactive animation.
