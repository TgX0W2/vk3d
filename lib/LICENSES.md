# Лицензии lib/

- steps.js, things.js, рисунки предметов (43 шт.), помощник аксонометрии — свой код visual-kit v2, MIT (как репо TgX0W2/vk3d).
- Встроен perfect-freehand 1.2.3 (геометрия пера, без изменений логики) — MIT:

```
MIT License

Copyright (c) 2021 Stephen Ruiz Ltd

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

- Приёмы движения — по текстам Emil Kowalski (emilkowalski/skills, MIT); «комета» — идея taste-skill (MIT), код свой.

- axon.js, graph.js, fit.js, vk3d.js — own code, MIT (see /LICENSE).
- three.min.js — three.js r187, MIT License, Copyright 2010-2025 three.js authors (https://github.com/mrdoob/three.js); minified build, addons used by vk3d.js are bundled inside vk3d.js (OrbitControls, RoomEnvironment and others from three/examples/jsm, MIT).
- graph.js may load at run time from jsDelivr: elkjs 0.12.2 (EPL-2.0, unmodified, not bundled) and roughjs 4.6.6 (MIT, not bundled).
