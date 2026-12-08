import type { FormEvent } from 'react';
import type { Slide } from '../types/slide.js';
import { dispatch } from '../editor.js';
import {
  addImageToActiveSlide,
  addTextToActiveSlide,
  clearActiveSlideBackground,
  removeObjectFromActiveSlide,
  setActiveSlideBackgroundColor,
  setActiveSlideBackgroundGradient,
  setActiveSlideBackgroundImage,
} from '../actions.js';
import Button from './Button.js';
import TextInput from './TextInput.js';
import styles from './SlideProperties.module.css';

type SlidePropertiesProps = {
  slide: Slide;
};

function readString(
  data: FormData,
  name: string,
  fallback = '',
): string {
  const value = data.get(name);
  return typeof value === 'string' ? value : fallback;
}

function readNumber(
  data: FormData,
  name: string,
  fallback: number,
): number {
  const rawValue = data.get(name);

  if (rawValue === null || rawValue === '') {
    return fallback;
  }

  const value = Number(rawValue);
  return Number.isFinite(value) ? value : fallback;
}

function SlideProperties({ slide }: SlidePropertiesProps) {
  function handleBackgroundColor(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const data = new FormData(event.currentTarget);

    dispatch(setActiveSlideBackgroundColor, {
      color: readString(data, 'color', '#ffffff'),
    });
  }

  function handleBackgroundImage(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const imageUrl = readString(data, 'imageUrl').trim();

    if (!imageUrl) {
      return;
    }

    form.reset();
    dispatch(setActiveSlideBackgroundImage, { imageUrl });
  }

  function handleBackgroundGradient(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const colors = readString(data, 'colors')
      .split(',')
      .map((color) => color.trim())
      .filter(Boolean);

    if (colors.length < 2) {
      window.alert(
        'Для градиента нужно минимум два цвета через запятую, например: yellow, orange',
      );
      return;
    }

    const angle = readNumber(data, 'angle', 0);
    form.reset();
    dispatch(setActiveSlideBackgroundGradient, { colors, angle });
  }

  function handleAddText(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const content = readString(data, 'content').trim();

    if (!content) {
      return;
    }

    form.reset();
    dispatch(addTextToActiveSlide, {
      content,
      x: readNumber(data, 'x', 50),
      y: readNumber(data, 'y', 50),
      width: readNumber(data, 'width', 400),
      height: readNumber(data, 'height', 60),
      fontFamily: readString(data, 'fontFamily', 'Arial'),
      fontSize: readNumber(data, 'fontSize', 24),
      fontColor: readString(data, 'fontColor', '#333333'),
    });
  }

  function handleAddImage(event: FormEvent<HTMLFormElement>): void {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const imageUrl = readString(data, 'imageUrl').trim();

    if (!imageUrl) {
      return;
    }

    form.reset();
    dispatch(addImageToActiveSlide, {
      imageUrl,
      x: readNumber(data, 'x', 100),
      y: readNumber(data, 'y', 100),
      width: readNumber(data, 'width', 400),
      height: readNumber(data, 'height', 300),
    });
  }

  return (
    <aside className={styles.properties}>
      <h2 className={styles.title}>Свойства слайда</h2>
      <p className={styles.subtitle}>{slide.name}</p>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Фон</h3>

        <form className={styles.inlineForm} onSubmit={handleBackgroundColor}>
          <TextInput type="color" name="color" defaultValue="#ffffff" />
          <Button type="submit" text="Цвет" />
          <Button
            text="Убрать фон"
            onClick={() => dispatch(clearActiveSlideBackground)}
          />
        </form>

        <form className={styles.inlineForm} onSubmit={handleBackgroundImage}>
          <TextInput
            name="imageUrl"
            placeholder="URL фонового изображения"
            className={styles.grow}
          />
          <Button type="submit" text="Фон" />
        </form>

        <form className={styles.inlineForm} onSubmit={handleBackgroundGradient}>
          <TextInput
            name="colors"
            placeholder="Цвета через запятую"
            className={styles.grow}
          />
          <TextInput
            type="number"
            name="angle"
            defaultValue="0"
            min={0}
            max={360}
            className={styles.numberInput}
          />
          <Button type="submit" text="Градиент" />
        </form>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Добавить текст</h3>

        <form className={styles.form} onSubmit={handleAddText}>
          <div className={styles.textRow}>
            <TextInput
              name="content"
              placeholder="Текст"
              className={styles.grow}
            />
            <TextInput
              type="color"
              name="fontColor"
              defaultValue="#333333"
              className={styles.colorInput}
            />
          </div>

          <div className={styles.grid}>
            <TextInput name="fontFamily" defaultValue="Arial" placeholder="Шрифт" />
            <TextInput
              type="number"
              name="fontSize"
              defaultValue="24"
              min={8}
              max={200}
              placeholder="Размер"
            />
            <TextInput type="number" name="x" placeholder="X" />
            <TextInput type="number" name="y" placeholder="Y" />
            <TextInput type="number" name="width" placeholder="Ширина" />
            <TextInput type="number" name="height" placeholder="Высота" />
          </div>

          <Button type="submit" text="Добавить текст" />
        </form>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Добавить изображение</h3>

        <form className={styles.form} onSubmit={handleAddImage}>
          <TextInput name="imageUrl" placeholder="URL изображения" />

          <div className={styles.grid}>
            <TextInput type="number" name="x" placeholder="X" />
            <TextInput type="number" name="y" placeholder="Y" />
            <TextInput type="number" name="width" placeholder="Ширина" />
            <TextInput type="number" name="height" placeholder="Высота" />
          </div>

          <Button type="submit" text="Добавить изображение" />
        </form>
      </section>

      <section className={styles.section}>
        <h3 className={styles.sectionTitle}>Объекты слайда</h3>

        <div className={styles.objectList}>
          {slide.objects.map((object) => (
            <div key={object.id} className={styles.objectItem}>
              <span className={styles.objectLabel}>
                {object.type === 'text'
                  ? `Текст: ${object.content}`
                  : 'Изображение'}
              </span>
              <Button
                text="Удалить"
                onClick={() =>
                  dispatch(removeObjectFromActiveSlide, object.id)
                }
                className={styles.smallButton}
              />
            </div>
          ))}

          {slide.objects.length === 0 && (
            <p className={styles.muted}>На слайде пока нет объектов</p>
          )}
        </div>
      </section>
    </aside>
  );
}

export default SlideProperties;
