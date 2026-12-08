import type { Presentation } from '../types/presentation.js';
import type { Background, Slide } from '../types/slide.js';
import type { SlideObject } from '../types/objects.js';

function generateId(): string {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substring(2, 8);
  return `${timestamp}-${randomPart}`;
}

function createDefaultSlide(slideName: string): Slide {
  return {
    id: generateId(),
    name: slideName,
    background: { type: 'none' },
    objects: [],
  };
}

function cloneBackground(background: Background): Background {
  if (background.type === 'gradient') {
    return { ...background, colors: [...background.colors] };
  }

  return { ...background };
}

function cloneObject(object: SlideObject): SlideObject {
  if (object.type === 'text') {
    return { ...object, id: generateId() };
  }

  return { ...object, id: generateId() };
}

function addSlide(presentation: Presentation, slideName?: string): Presentation {
  const newSlide = createDefaultSlide(
    slideName || `Слайд ${presentation.slides.length + 1}`,
  );

  return {
    ...presentation,
    slides: [...presentation.slides, newSlide],
  };
}

function removeSlides(
  presentation: Presentation,
  slideIds: string[],
): Presentation {
  const slides = presentation.slides.filter(
    (slide) => !slideIds.includes(slide.id),
  );

  const activeSlideId = slides.some(
    (slide) => slide.id === presentation.activeSlideId,
  )
    ? presentation.activeSlideId
    : (slides[0]?.id ?? '');

  return {
    ...presentation,
    slides,
    activeSlideId,
  };
}

function moveSlide(
  presentation: Presentation,
  slideId: string,
  newIndex: number,
): Presentation {
  const currentIndex = presentation.slides.findIndex(
    (slide) => slide.id === slideId,
  );

  if (currentIndex === -1) {
    return presentation;
  }

  const slides = [...presentation.slides];
  const [movedSlide] = slides.splice(currentIndex, 1);

  if (!movedSlide) {
    return presentation;
  }

  const targetIndex = Math.max(0, Math.min(newIndex, slides.length));
  slides.splice(targetIndex, 0, movedSlide);

  return {
    ...presentation,
    slides,
  };
}

function setActiveSlide(
  presentation: Presentation,
  slideId: string,
): Presentation {
  const slideExists = presentation.slides.some((slide) => slide.id === slideId);

  if (!slideExists) {
    return presentation;
  }

  return {
    ...presentation,
    activeSlideId: slideId,
  };
}

function duplicateSlide(
  presentation: Presentation,
  slideId: string,
): Presentation {
  const sourceIndex = presentation.slides.findIndex(
    (slide) => slide.id === slideId,
  );
  const sourceSlide = presentation.slides[sourceIndex];

  if (!sourceSlide) {
    return presentation;
  }

  const duplicatedSlide: Slide = {
    ...sourceSlide,
    id: generateId(),
    name: `${sourceSlide.name} (копия)`,
    background: cloneBackground(sourceSlide.background),
    objects: sourceSlide.objects.map(cloneObject),
  };

  const slides = [...presentation.slides];
  slides.splice(sourceIndex + 1, 0, duplicatedSlide);

  return {
    ...presentation,
    slides,
  };
}

function setSlideBackgroundColor(slide: Slide, color: string): Slide {
  return {
    ...slide,
    background: { type: 'color', value: color },
  };
}

function setSlideBackgroundImage(slide: Slide, imageUrl: string): Slide {
  return {
    ...slide,
    background: { type: 'image', src: imageUrl },
  };
}

function setSlideBackgroundGradient(
  slide: Slide,
  colors: string[],
  angle?: number,
): Slide {
  const background: Background =
    angle === undefined
      ? { type: 'gradient', colors: [...colors] }
      : { type: 'gradient', colors: [...colors], angle };

  return {
    ...slide,
    background,
  };
}

function clearSlideBackground(slide: Slide): Slide {
  return {
    ...slide,
    background: { type: 'none' },
  };
}

export {
  addSlide,
  clearSlideBackground,
  duplicateSlide,
  moveSlide,
  removeSlides,
  setActiveSlide,
  setSlideBackgroundColor,
  setSlideBackgroundGradient,
  setSlideBackgroundImage,
};
