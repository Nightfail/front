import { describe, expect, it } from 'vitest';
import {
  addImageObject,
  addTextObject,
  moveObject,
  removeObject,
  resizeObject,
  updateTextObjectStyle,
} from '../functions/objects.js';
import type { Slide } from '../types/slide.js';
import type { TextObject } from '../types/objects.js';

function snapshot<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function createEmptySlide(): Slide {
  return {
    id: 'slide-1',
    name: 'Slide',
    background: { type: 'none' },
    objects: [],
  };
}

function getTextObject(slide: Slide, index = 0): TextObject {
  const object = slide.objects[index];

  if (!object || object.type !== 'text') {
    throw new Error('Expected a text object');
  }

  return object;
}

describe('addTextObject', () => {
  it('should add a text object with the given properties', () => {
    const slide = createEmptySlide();
    const before = snapshot(slide);

    const updated = addTextObject(
      slide,
      'Hello, world!',
      10,
      20,
      300,
      100,
      'Arial',
      24,
      '#000000',
    );

    expect(updated.objects).toHaveLength(1);

    const textObject = getTextObject(updated);
    expect(textObject.type).toBe('text');
    expect(typeof textObject.id).toBe('string');
    expect(textObject.id.length).toBeGreaterThan(0);
    expect(textObject.content).toBe('Hello, world!');
    expect(textObject.x).toBe(10);
    expect(textObject.y).toBe(20);
    expect(textObject.width).toBe(300);
    expect(textObject.height).toBe(100);
    expect(textObject.name).toBe('Hello, world!');
    expect(textObject.fontFamily).toBe('Arial');
    expect(textObject.fontSize).toBe(24);
    expect(textObject.color).toBe('#000000');

    expect(slide).toEqual(before);
  });

  it('should keep existing objects and generate unique ids', () => {
    const slide = createEmptySlide();

    const first = addTextObject(
      slide,
      'First',
      0,
      0,
      100,
      50,
      'Arial',
      16,
      '#000',
    );
    const second = addTextObject(
      first,
      'Second',
      0,
      0,
      100,
      50,
      'Arial',
      16,
      '#000',
    );

    expect(second.objects).toHaveLength(2);
    expect(second.objects[0]?.id).not.toBe(second.objects[1]?.id);
  });
});

describe('addImageObject', () => {
  it('should add an image object with the given properties', () => {
    const slide = createEmptySlide();
    const before = snapshot(slide);

    const updated = addImageObject(
      slide,
      'https://example.com/image.png',
      5,
      15,
      200,
      150,
    );

    expect(updated.objects).toHaveLength(1);

    const imageObject = updated.objects[0];
    expect(imageObject).toBeDefined();
    expect(imageObject?.type).toBe('image');
    expect(typeof imageObject?.id).toBe('string');
    expect(imageObject?.name).toBe('Изображение');
    expect(imageObject?.src).toBe('https://example.com/image.png');
    expect(imageObject?.x).toBe(5);
    expect(imageObject?.y).toBe(15);
    expect(imageObject?.width).toBe(200);
    expect(imageObject?.height).toBe(150);

    expect(slide).toEqual(before);
  });
});

describe('removeObject', () => {
  it('should remove only the object with the given id', () => {
    const slide = createEmptySlide();
    const withText = addTextObject(
      slide,
      'Text',
      0,
      0,
      100,
      50,
      'Arial',
      16,
      '#000',
    );
    const withBoth = addImageObject(
      withText,
      'https://example.com/image.png',
      0,
      0,
      100,
      50,
    );
    const textId = withBoth.objects[0]?.id ?? '';
    const before = snapshot(withBoth);

    const updated = removeObject(withBoth, textId);

    expect(updated.objects).toHaveLength(1);
    expect(updated.objects[0]?.type).toBe('image');
    expect(withBoth).toEqual(before);
  });

  it('should not change the slide for an unknown object id', () => {
    const slide = addTextObject(
      createEmptySlide(),
      'Text',
      0,
      0,
      100,
      50,
      'Arial',
      16,
      '#000',
    );

    const updated = removeObject(slide, 'unknown-id');

    expect(updated.objects).toHaveLength(1);
  });
});

describe('moveObject', () => {
  it('should move a text object and keep its other properties', () => {
    const slide = addTextObject(
      createEmptySlide(),
      'Text',
      10,
      20,
      100,
      50,
      'Arial',
      16,
      '#000',
    );
    const objectId = slide.objects[0]?.id ?? '';
    const before = snapshot(slide);

    const updated = moveObject(slide, objectId, 300, 400);

    const moved = getTextObject(updated);
    expect(moved.x).toBe(300);
    expect(moved.y).toBe(400);
    expect(moved.width).toBe(100);
    expect(moved.height).toBe(50);
    expect(moved.content).toBe('Text');
    expect(slide).toEqual(before);
  });

  it('should move an image object', () => {
    const slide = addImageObject(
      createEmptySlide(),
      'https://example.com/image.png',
      10,
      20,
      100,
      50,
    );
    const objectId = slide.objects[0]?.id ?? '';

    const updated = moveObject(slide, objectId, 50, 60);

    expect(updated.objects[0]?.x).toBe(50);
    expect(updated.objects[0]?.y).toBe(60);
  });

  it('should not change the slide for an unknown object id', () => {
    const slide = addTextObject(
      createEmptySlide(),
      'Text',
      0,
      0,
      100,
      50,
      'Arial',
      16,
      '#000',
    );

    const updated = moveObject(slide, 'unknown-id', 100, 100);

    expect(updated).toEqual(slide);
  });
});

describe('resizeObject', () => {
  it('should resize a text object and keep its other properties', () => {
    const slide = addTextObject(
      createEmptySlide(),
      'Text',
      10,
      20,
      100,
      50,
      'Arial',
      16,
      '#000',
    );
    const objectId = slide.objects[0]?.id ?? '';
    const before = snapshot(slide);

    const updated = resizeObject(slide, objectId, 500, 250);

    const resized = getTextObject(updated);
    expect(resized.width).toBe(500);
    expect(resized.height).toBe(250);
    expect(resized.x).toBe(10);
    expect(resized.y).toBe(20);
    expect(slide).toEqual(before);
  });

  it('should resize an image object', () => {
    const slide = addImageObject(
      createEmptySlide(),
      'https://example.com/image.png',
      10,
      20,
      100,
      50,
    );
    const objectId = slide.objects[0]?.id ?? '';

    const updated = resizeObject(slide, objectId, 640, 480);

    expect(updated.objects[0]?.width).toBe(640);
    expect(updated.objects[0]?.height).toBe(480);
  });
});

describe('updateTextObjectStyle', () => {
  it('should update the style of a text object', () => {
    const slide = addTextObject(
      createEmptySlide(),
      'Text',
      10,
      20,
      100,
      50,
      'Arial',
      16,
      '#000000',
    );
    const objectId = slide.objects[0]?.id ?? '';
    const before = snapshot(slide);

    const updated = updateTextObjectStyle(
      slide,
      objectId,
      'Georgia',
      32,
      '#ff0000',
    );

    const styled = getTextObject(updated);
    expect(styled.fontFamily).toBe('Georgia');
    expect(styled.fontSize).toBe(32);
    expect(styled.color).toBe('#ff0000');
    expect(styled.content).toBe('Text');
    expect(slide).toEqual(before);
  });

  it('should not change image objects', () => {
    const slide = addImageObject(
      createEmptySlide(),
      'https://example.com/image.png',
      10,
      20,
      100,
      50,
    );
    const objectId = slide.objects[0]?.id ?? '';

    const updated = updateTextObjectStyle(
      slide,
      objectId,
      'Georgia',
      32,
      '#ff0000',
    );

    expect(updated).toEqual(slide);
  });
});
