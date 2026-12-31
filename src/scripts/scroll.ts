// Eases mouse-wheel scrolling. Touch scrolling stays native.
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  new Lenis({ autoRaf: true, anchors: true, lerp: 0.1 });
}
