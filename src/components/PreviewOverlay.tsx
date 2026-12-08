import type { Presentation } from '../types/presentation.js';
import { dispatch } from '../editor.js';
import { setActiveSlide } from '../functions/slide.js';
import Button from './Button.js';
import SlidePreview from './SlidePreview.js';
import styles from './PreviewOverlay.module.css';

type PreviewOverlayProps = {
  presentation: Presentation;
  onClose: () => void;
};

function PreviewOverlay({ presentation, onClose }: PreviewOverlayProps) {
  const foundIndex = presentation.slides.findIndex(
    (slide) => slide.id === presentation.activeSlideId,
  );
  const currentIndex = foundIndex >= 0 ? foundIndex : 0;
  const currentSlide = presentation.slides[currentIndex];

  function goToPrevious(): void {
    const previousSlide = presentation.slides[currentIndex - 1];

    if (previousSlide) {
      dispatch(setActiveSlide, previousSlide.id);
    }
  }

  function goToNext(): void {
    const nextSlide = presentation.slides[currentIndex + 1];

    if (nextSlide) {
      dispatch(setActiveSlide, nextSlide.id);
    }
  }

  if (!currentSlide) {
    return (
      <div className={styles.overlay}>
        <div className={styles.empty}>
          <p>В презентации нет слайдов</p>
          <Button text="Закрыть" onClick={onClose} />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.overlay}>
      <div className={styles.header}>
        <span>{presentation.name}</span>
        <span>
          {currentIndex + 1} / {presentation.slides.length}
        </span>
      </div>

      <div className={styles.stage}>
        <SlidePreview slide={currentSlide} />
      </div>

      <div className={styles.controls}>
        <Button
          text="Назад"
          onClick={goToPrevious}
          disabled={currentIndex === 0}
        />
        <Button
          text="Далее"
          onClick={goToNext}
          disabled={currentIndex === presentation.slides.length - 1}
        />
        <Button
          text="Закрыть"
          onClick={onClose}
          className={styles.closeButton}
        />
      </div>
    </div>
  );
}

export default PreviewOverlay;
