# Open Cinema Engine

An experimental, dependency-free JavaScript toolkit for generating deterministic SVG animation frames for short-form videos.

This is a new public starter implementation, not a release of any private production engine. It currently supports animated circles and rectangles, keyframe interpolation, easing and SVG frame export. It does not generate audio, AI content or encoded video.

## Quick start

Requires Node.js 20+.

```sh
git clone https://github.com/HenriqueCerqueira02/V-deos-animados-para-redes-sociais.git
cd V-deos-animados-para-redes-sociais
npm test
npm run demo
```

The demo writes individual SVG frames to `out/`. These can be previewed in a browser or imported into a compatible video workflow after rasterization.

## API

```js
import { renderFrame } from './src/engine.mjs';
const scene = {
  width: 1080, height: 1920, duration: 2, fps: 30,
  background: '#111827',
  layers: [{ type: 'circle', radius: 80, fill: '#f59e0b',
    keyframes: [{ t: 0, x: 100, y: 960 }, { t: 2, x: 980, y: 960 }] }]
};
console.log(renderFrame(scene, 1));
```

Each layer has ordered keyframes with time in seconds, x/y position and optional opacity (default 1). Layers may specify `easing: 'smooth'` for smoothstep interpolation; otherwise motion is linear. Rectangles use width and height; circles use radius. Coordinates represent the center of each shape. The renderer holds the nearest keyframe outside its time range.

## Roadmap

- Scene validation and more shape types
- Camera motion and hierarchical transforms
- Optional raster and video export
- Reusable character rigs and examples

Contributions are welcome. Please report reproducible issues or propose changes before large pull requests. See [CONTRIBUTING.md](CONTRIBUTING.md).

MIT licensed. This project is early-stage; no adoption or production-readiness claims are made.
