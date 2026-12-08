import type { Presentation } from './types/presentation.js';
import type { Slide } from './types/slide.js';
import {
  addSlide,
  clearSlideBackground,
  setSlideBackgroundColor,
  setSlideBackgroundGradient,
  setSlideBackgroundImage,
} from './functions/slide.js';
import {
  addImageObject,
  addTextObject,
  removeObject,
} from './functions/objects.js';

type AddTextParams = {
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  fontFamily: string;
  fontSize: number;
  fontColor: string;
};

type AddImageParams = {
  imageUrl: string;
  x: number;
  y: number;
  width: number;
  height: number;
};

type BackgroundColorParams = {
  color: string;
};

type BackgroundImageParams = {
  imageUrl: string;
};

type BackgroundGradientParams = {
  colors: string[];
  angle?: number;
};

function updateSlide(
  presentation: Presentation,
  slideId: string,
  modifier: (slide: Slide) => Slide,
): Presentation {
  return {
    ...presentation,
    slides: presentation.slides.map((slide) =>
      slide.id === slideId ? modifier(slide) : slide,
    ),
  };
}

function updateActiveSlide(
  presentation: Presentation,
  modifier: (slide: Slide) => Slide,
): Presentation {
  const activeSlide =
    presentation.slides.find(
      (slide) => slide.id === presentation.activeSlideId,
    ) ?? presentation.slides[0];

  if (!activeSlide) {
    return presentation;
  }

  return updateSlide(presentation, activeSlide.id, modifier);
}

function addSlideToPresentation(
  presentation: Presentation,
  slideName?: string,
): Presentation {
  const updated = addSlide(presentation, slideName);
  const lastSlide = updated.slides[updated.slides.length - 1];

  return lastSlide
    ? { ...updated, activeSlideId: lastSlide.id }
    : updated;
}

function addTextToActiveSlide(
  presentation: Presentation,
  params: AddTextParams,
): Presentation {
  return updateActiveSlide(presentation, (slide) =>
    addTextObject(
      slide,
      params.content,
      params.x,
      params.y,
      params.width,
      params.height,
      params.fontFamily,
      params.fontSize,
      params.fontColor,
    ),
  );
}

function addImageToActiveSlide(
  presentation: Presentation,
  params: AddImageParams,
): Presentation {
  return updateActiveSlide(presentation, (slide) =>
    addImageObject(
      slide,
      params.imageUrl,
      params.x,
      params.y,
      params.width,
      params.height,
    ),
  );
}

function removeObjectFromActiveSlide(
  presentation: Presentation,
  objectId: string,
): Presentation {
  return updateActiveSlide(presentation, (slide) =>
    removeObject(slide, objectId),
  );
}

function setActiveSlideBackgroundColor(
  presentation: Presentation,
  params: BackgroundColorParams,
): Presentation {
  return updateActiveSlide(presentation, (slide) =>
    setSlideBackgroundColor(slide, params.color),
  );
}

function setActiveSlideBackgroundImage(
  presentation: Presentation,
  params: BackgroundImageParams,
): Presentation {
  return updateActiveSlide(presentation, (slide) =>
    setSlideBackgroundImage(slide, params.imageUrl),
  );
}

function setActiveSlideBackgroundGradient(
  presentation: Presentation,
  params: BackgroundGradientParams,
): Presentation {
  return updateActiveSlide(presentation, (slide) =>
    setSlideBackgroundGradient(slide, params.colors, params.angle),
  );
}

function clearActiveSlideBackground(
  presentation: Presentation,
): Presentation {
  return updateActiveSlide(presentation, clearSlideBackground);
}

export {
  addImageToActiveSlide,
  addSlideToPresentation,
  addTextToActiveSlide,
  clearActiveSlideBackground,
  removeObjectFromActiveSlide,
  setActiveSlideBackgroundColor,
  setActiveSlideBackgroundGradient,
  setActiveSlideBackgroundImage,
};
