import { describe, expect, it } from 'vitest';
import {
  createPresentation,
  loadPresentation,
  savePresentation,
  updatePresentationName,
} from '../functions/presentation.js';
import { addSlide } from '../functions/slide.js';
import type { Presentation } from '../types/presentation.js';

function snapshot<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

describe('createPresentation', () => {
  it('should create a presentation with a default slide', () => {
    const presentation = createPresentation('My Presentation');

    expect(presentation.name).toBe('My Presentation');
    expect(typeof presentation.id).toBe('string');
    expect(presentation.id.length).toBeGreaterThan(0);
    expect(presentation.slides).toHaveLength(1);

    const slide = presentation.slides[0];
    expect(slide).toBeDefined();
    expect(slide?.name).toBe('Слайд 1');
    expect(slide?.background).toEqual({ type: 'none' });
    expect(slide?.objects).toEqual([]);
    expect(presentation.activeSlideId).toBe(slide?.id);
  });

  it('should generate unique ids for different presentations', () => {
    const first = createPresentation('First');
    const second = createPresentation('Second');

    expect(first.id).not.toBe(second.id);
    expect(first.slides[0]?.id).not.toBe(second.slides[0]?.id);
  });
});

describe('updatePresentationName', () => {
  it('should return a new presentation with the updated name', () => {
    const presentation = createPresentation('Old name');
    const before = snapshot(presentation);

    const updated = updatePresentationName(presentation, 'New name');

    expect(updated).not.toBe(presentation);
    expect(updated.name).toBe('New name');
    expect(updated.id).toBe(presentation.id);
    expect(updated.slides).toEqual(presentation.slides);
    expect(updated.activeSlideId).toBe(presentation.activeSlideId);
    expect(presentation).toEqual(before);
  });
});

describe('savePresentation / loadPresentation', () => {
  it('should serialize a presentation to formatted JSON', () => {
    const presentation = createPresentation('Saved presentation');

    const json = savePresentation(presentation);

    expect(typeof json).toBe('string');
    expect(json).toContain('\n');
    expect(JSON.parse(json)).toEqual(presentation);
  });

  it('should deserialize JSON back into a presentation', () => {
    const presentation = createPresentation('Round trip');
    const json = savePresentation(presentation);

    const loaded = loadPresentation(json);

    expect(loaded).toEqual(presentation);
    expect(loaded).not.toBe(presentation);
  });
});

describe('addSlide', () => {
  it('should add a slide with a generated default name', () => {
    const presentation = createPresentation('Slides');
    const before = snapshot(presentation);

    const updated = addSlide(presentation);

    expect(updated.slides).toHaveLength(2);
    expect(updated.slides[1]?.name).toBe('Слайд 2');
    expect(updated.slides[1]?.background).toEqual({ type: 'none' });
    expect(updated.slides[1]?.objects).toEqual([]);
    expect(updated.slides[1]?.id).not.toBe(updated.slides[0]?.id);
    expect(updated.activeSlideId).toBe(updated.slides[0]?.id);
    expect(presentation).toEqual(before);
  });

  it('should add a slide with a custom name', () => {
    const presentation = createPresentation('Slides');

    const updated = addSlide(presentation, 'Введение');

    expect(updated.slides).toHaveLength(2);
    expect(updated.slides[1]?.name).toBe('Введение');
  });

  it('should not mutate the original presentation', () => {
    const presentation: Presentation = createPresentation('Slides');
    const originalSlides = presentation.slides;

    const updated = addSlide(presentation);

    expect(presentation.slides).toHaveLength(1);
    expect(presentation.slides).toBe(originalSlides);
    expect(updated.slides).not.toBe(originalSlides);
  });
});
