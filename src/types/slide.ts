import type { SlideObject } from './objects.js';

type Background =
  | { type: 'none' }
  | { type: 'color'; value: string }
  | { type: 'image'; src: string }
  | { type: 'gradient'; colors: string[]; angle?: number };

type Slide = {
  id: string;
  name: string;
  background: Background;
  objects: SlideObject[];
};

export { Background, Slide };
