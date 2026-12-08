import type { CSSProperties } from 'react';
import type { Background, Slide } from '../types/slide.js';
import SlideObject from './SlideObject.js';
import styles from './SlidePreview.module.css';

type SlidePreviewProps = {
  slide: Slide;
};

function getBackgroundStyle(background: Background): CSSProperties {
  switch (background.type) {
    case 'none':
      return { backgroundColor: '#ffffff' };

    case 'color':
      return { backgroundColor: background.value };

    case 'image':
      return {
        backgroundColor: '#ffffff',
        backgroundImage: `url("${background.src}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      };

    case 'gradient':
      return {
        backgroundColor: '#ffffff',
        backgroundImage: `linear-gradient(${background.angle ?? 0}deg, ${background.colors.join(', ')})`,
      };
  }
}

function SlidePreview({ slide }: SlidePreviewProps) {
  return (
    <div className={styles.slide} style={getBackgroundStyle(slide.background)}>
      {slide.objects.map((object) => (
        <SlideObject key={object.id} object={object} />
      ))}
    </div>
  );
}

export default SlidePreview;
