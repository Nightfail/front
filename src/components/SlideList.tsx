import type { Presentation } from '../types/presentation.js';
import { dispatch } from '../editor.js';
import { removeSlides, setActiveSlide } from '../functions/slide.js';
import SlidePreview from './SlidePreview.js';
import styles from './SlideList.module.css';

type SlideListProps = {
  presentation: Presentation;
};

function SlideList({ presentation }: SlideListProps) {
  function handleSelect(slideId: string): void {
    dispatch(setActiveSlide, slideId);
  }

  function handleRemove(slideId: string, slideName: string): void {
    const shouldRemove = window.confirm(`Удалить слайд «${slideName}»?`);

    if (shouldRemove) {
      dispatch(removeSlides, [slideId]);
    }
  }

  return (
    <aside className={styles.sidebar}>
      <div className={styles.header}>
        <span>Слайды</span>
        <span>{presentation.slides.length}</span>
      </div>

      <div className={styles.list}>
        {presentation.slides.map((slide, index) => {
          const isActive = slide.id === presentation.activeSlideId;

          return (
            <div
              key={slide.id}
              className={[styles.item, isActive ? styles.active : '']
                .filter(Boolean)
                .join(' ')}
              role="button"
              tabIndex={0}
              title="Клик — выбрать слайд, правый клик — удалить"
              onClick={() => handleSelect(slide.id)}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault();
                  handleSelect(slide.id);
                }
              }}
              onContextMenu={(event) => {
                event.preventDefault();
                handleRemove(slide.id, slide.name);
              }}
            >
              <span className={styles.number}>{index + 1}</span>
              <div className={styles.thumbnail}>
                <SlidePreview slide={slide} />
              </div>
              <div className={styles.name}>{slide.name}</div>
            </div>
          );
        })}

        {presentation.slides.length === 0 && (
          <p className={styles.empty}>Нет слайдов</p>
        )}
      </div>
    </aside>
  );
}

export default SlideList;
