import React, { useEffect, useRef } from 'react';
import p5 from 'p5';

export type SketchProps = {
  setup: (p: p5, canvasParentRef: Element) => void;
  draw?: (p: p5) => void;
  windowResized?: (p: p5) => void;
};

// Minimal replacement for react-p5: one p5 instance per mounted component,
// removed on unmount so StrictMode's double-mount leaves a single canvas.
// Must be loaded client-side only; p5 touches `window` at import time.
const P5Sketch = ({ setup, draw, windowResized }: SketchProps) => {
  const parent = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = parent.current;
    if (!node) return;
    const instance = new p5((p: p5) => {
      p.setup = () => setup(p, node);
      if (draw) p.draw = () => draw(p);
      if (windowResized) p.windowResized = () => windowResized(p);
    }, node);
    // p5 only reacts to window resizes; layout reflows (font load, grid
    // breakpoint) change the parent's width without one, so watch it directly.
    const observer = new ResizeObserver(() => { if (windowResized) windowResized(instance); });
    observer.observe(node);
    return () => { observer.disconnect(); instance.remove(); };
  }, [setup, draw, windowResized]);

  return <div ref={parent} className="[&_canvas]:block" />;
};

export default P5Sketch;
