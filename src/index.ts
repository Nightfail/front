import type { Presentation } from './types/presentation.js';
import type { Background, Slide } from './types/slide.js';
import type { ImageObject, SlideObject, TextObject } from './types/objects.js';
import {
  createPresentation,
  loadPresentation,
  savePresentation,
  updatePresentationName,
} from './functions/presentation.js';
import {
  addSlide,
  clearSlideBackground,
  duplicateSlide,
  moveSlide,
  removeSlides,
  setActiveSlide,
  setSlideBackgroundColor,
  setSlideBackgroundGradient,
  setSlideBackgroundImage,
} from './functions/slide.js';
import {
  addImageObject,
  addTextObject,
  moveObject,
  removeObject,
  resizeObject,
  updateTextObjectStyle,
} from './functions/objects.js';

export type { Background, ImageObject, Presentation, Slide, SlideObject, TextObject };

export {
  addImageObject,
  addSlide,
  addTextObject,
  clearSlideBackground,
  createPresentation,
  duplicateSlide,
  loadPresentation,
  moveObject,
  moveSlide,
  removeObject,
  removeSlides,
  resizeObject,
  savePresentation,
  setActiveSlide,
  setSlideBackgroundColor,
  setSlideBackgroundGradient,
  setSlideBackgroundImage,
  updatePresentationName,
  updateTextObjectStyle,
};
