import { describe, expect, it } from 'vitest';
import { createPresentation } from '../functions/presentation.js';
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
} from '../functions/slide.js';
import type { Presentation } from '../types/presentation.js';
import type { Slide } from '../types/slide.js';

function snapshot<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function presentationWithSlides(count: number): Presentation {
  let presentation = createPresentation('Test presentation');

  for (let index = 2; index <= count; index += 1) {
    presentation = addSlide(presentation, `Слайд ${index}`);
  }

  return presentation;
}

function slideNames(presentation: Presentation): string[] {
  return presentation.slides.map((slide) => slide.name);
}

describe('removeSlides', () => {
  it('should remove a single slide', () => {
    const presentation = presentationWithSlides(3);
    const before = snapshot(presentation);
    const slideToRemove = presentation.slides[1];

    const updated = removeSlides(presentation, [slideToRemove?.id ?? '']);

    expect(updated.slides).toHaveLength(2);
    expect(updated.slides.some((slide) => slide.id === slideToRemove?.id)).toBe(
      false,
    );
    expect(updated.activeSlideId).toBe(presentation.activeSlideId);
    expect(presentation).toEqual(before);
  });

  it('should remove several slides at once', () => {
    const presentation = presentationWithSlides(4);
    const idsToRemove = [
      presentation.slides[1]?.id ?? '',
      presentation.slides[3]?.id ?? '',
    ];

    const updated = removeSlides(presentation, idsToRemove);

    expect(updated.slides).toHaveLength(2);
    expect(slideNames(updated)).toEqual(['Слайд 1', 'Слайд 3']);
  });

  it('should select the first remaining slide when the active slide is removed', () => {
    const presentation = presentationWithSlides(3);
    const activeSlide = presentation.slides[1];
    const withActive = setActiveSlide(presentation, activeSlide?.id ?? '');

    const updated = removeSlides(withActive, [activeSlide?.id ?? '']);

    expect(updated.activeSlideId).toBe(updated.slides[0]?.id);
  });

  it('should clear the active slide id when all slides are removed', () => {
    const presentation = presentationWithSlides(2);
    const allIds = presentation.slides.map((slide) => slide.id);

    const updated = removeSlides(presentation, allIds);

    expect(updated.slides).toEqual([]);
    expect(updated.activeSlideId).toBe('');
  });

  it('should keep the presentation unchanged when no ids match', () => {
    const presentation = presentationWithSlides(2);

    const updated = removeSlides(presentation, ['unknown-id']);

    expect(updated.slides).toHaveLength(2);
  });
});

describe('moveSlide', () => {
  it('should move a slide to the beginning', () => {
    const presentation = presentationWithSlides(4);
    const lastSlide = presentation.slides[3];
    const before = snapshot(presentation);

    const updated = moveSlide(presentation, lastSlide?.id ?? '', 0);

    expect(slideNames(updated)).toEqual([
      'Слайд 4',
      'Слайд 1',
      'Слайд 2',
      'Слайд 3',
    ]);
    expect(presentation).toEqual(before);
  });

  it('should move a slide to the end', () => {
    const presentation = presentationWithSlides(4);
    const firstSlide = presentation.slides[0];

    const updated = moveSlide(presentation, firstSlide?.id ?? '', 3);

    expect(slideNames(updated)).toEqual([
      'Слайд 2',
      'Слайд 3',
      'Слайд 4',
      'Слайд 1',
    ]);
  });

  it('should clamp an index larger than the slides count to the end', () => {
    const presentation = presentationWithSlides(3);
    const firstSlide = presentation.slides[0];

    const updated = moveSlide(presentation, firstSlide?.id ?? '', 100);

    expect(slideNames(updated)).toEqual(['Слайд 2', 'Слайд 3', 'Слайд 1']);
  });

  it('should move a slide to the middle', () => {
    const presentation = presentationWithSlides(4);
    const firstSlide = presentation.slides[0];

    const updated = moveSlide(presentation, firstSlide?.id ?? '', 2);

    expect(slideNames(updated)).toEqual([
      'Слайд 2',
      'Слайд 3',
      'Слайд 1',
      'Слайд 4',
    ]);
  });

  it('should not change the presentation for an unknown slide id', () => {
    const presentation = presentationWithSlides(3);

    const updated = moveSlide(presentation, 'unknown-id', 1);

    expect(updated).toEqual(presentation);
  });
});

describe('setActiveSlide', () => {
  it('should set the active slide', () => {
    const presentation = presentationWithSlides(3);
    const target = presentation.slides[2];

    const updated = setActiveSlide(presentation, target?.id ?? '');

    expect(updated.activeSlideId).toBe(target?.id);
    expect(presentation.activeSlideId).toBe(presentation.slides[0]?.id);
  });

  it('should ignore an unknown slide id', () => {
    const presentation = presentationWithSlides(2);

    const updated = setActiveSlide(presentation, 'unknown-id');

    expect(updated.activeSlideId).toBe(presentation.activeSlideId);
  });
});

describe('duplicateSlide', () => {
  it('should insert a deep copy after the original slide', () => {
    const presentation = presentationWithSlides(2);
    const source = presentation.slides[0];
    const before = snapshot(presentation);

    const updated = duplicateSlide(presentation, source?.id ?? '');

    expect(updated.slides).toHaveLength(3);
    expect(updated.slides[1]?.name).toBe('Слайд 1 (копия)');
    expect(updated.slides[1]?.id).not.toBe(source?.id);
    expect(updated.slides[0]?.id).toBe(source?.id);
    expect(presentation).toEqual(before);
  });

  it('should not change the presentation for an unknown slide id', () => {
    const presentation = presentationWithSlides(2);

    const updated = duplicateSlide(presentation, 'unknown-id');

    expect(updated).toEqual(presentation);
  });
});

describe('setSlideBackgroundColor', () => {
  it('should set a solid background color', () => {
    const slide: Slide = {
      id: 'slide-1',
      name: 'Slide',
      background: { type: 'none' },
      objects: [],
    };
    const before = snapshot(slide);

    const updated = setSlideBackgroundColor(slide, '#ff0000');

    expect(updated.background).toEqual({ type: 'color', value: '#ff0000' });
    expect(updated.id).toBe(slide.id);
    expect(updated.name).toBe(slide.name);
    expect(slide).toEqual(before);
  });
});

describe('setSlideBackgroundImage', () => {
  it('should set a background image', () => {
    const slide: Slide = {
      id: 'slide-1',
      name: 'Slide',
      background: { type: 'none' },
      objects: [],
    };
    const before = snapshot(slide);

    const updated = setSlideBackgroundImage(slide, 'https://example.com/bg.png');

    expect(updated.background).toEqual({
      type: 'image',
      src: 'https://example.com/bg.png',
    });
    expect(slide).toEqual(before);
  });
});

describe('setSlideBackgroundGradient', () => {
  it('should set a gradient with an angle', () => {
    const slide: Slide = {
      id: 'slide-1',
      name: 'Slide',
      background: { type: 'none' },
      objects: [],
    };
    const before = snapshot(slide);

    const updated = setSlideBackgroundGradient(
      slide,
      ['#ffffff', '#000000'],
      45,
    );

    expect(updated.background).toEqual({
      type: 'gradient',
      colors: ['#ffffff', '#000000'],
      angle: 45,
    });
    expect(slide).toEqual(before);
  });

  it('should set a gradient without an angle', () => {
    const slide: Slide = {
      id: 'slide-1',
      name: 'Slide',
      background: { type: 'none' },
      objects: [],
    };

    const updated = setSlideBackgroundGradient(slide, ['red', 'blue']);

    expect(updated.background).toEqual({
      type: 'gradient',
      colors: ['red', 'blue'],
    });
  });

  it('should copy the colors array', () => {
    const slide: Slide = {
      id: 'slide-1',
      name: 'Slide',
      background: { type: 'none' },
      objects: [],
    };
    const colors = ['red', 'blue'];

    const updated = setSlideBackgroundGradient(slide, colors);
    colors.push('green');

    expect(updated.background).toEqual({
      type: 'gradient',
      colors: ['red', 'blue'],
    });
  });
});

describe('clearSlideBackground', () => {
  it('should reset the background to none', () => {
    const slide: Slide = {
      id: 'slide-1',
      name: 'Slide',
      background: { type: 'color', value: '#ffffff' },
      objects: [],
    };
    const before = snapshot(slide);

    const updated = clearSlideBackground(slide);

    expect(updated.background).toEqual({ type: 'none' });
    expect(updated.id).toBe(slide.id);
    expect(updated.name).toBe(slide.name);
    expect(slide).toEqual(before);
  });
});
