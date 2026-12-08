import type { Presentation } from '../types/presentation.js';
import SlidePreview from './SlidePreview.js';
import SlideProperties from './SlideProperties.js';
import styles from './Workspace.module.css';

type WorkspaceProps = {
  presentation: Presentation;
};

function Workspace({ presentation }: WorkspaceProps) {
  const activeSlide =
    presentation.slides.find(
      (slide) => slide.id === presentation.activeSlideId,
    ) ?? presentation.slides[0];

  if (!activeSlide) {
    return (
      <main className={styles.workspace}>
        <div className={styles.empty}>
          Добавьте слайд, чтобы начать работу
        </div>
      </main>
    );
  }

  return (
    <main className={styles.workspace}>
      <div className={styles.canvasArea}>
        <div className={styles.canvas}>
          <SlidePreview slide={activeSlide} />
        </div>
      </div>

      <SlideProperties slide={activeSlide} />
    </main>
  );
}

export default Workspace;
