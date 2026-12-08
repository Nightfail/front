import type { CSSProperties } from 'react';
import type { SlideObject as SlideObjectModel } from '../types/objects.js';
import styles from './SlideObject.module.css';

const SLIDE_WIDTH = 960;
const SLIDE_HEIGHT = 540;

type SlideObjectProps = {
  object: SlideObjectModel;
};

function getPositionStyle(object: SlideObjectModel): CSSProperties {
  return {
    position: 'absolute',
    left: `${(object.x / SLIDE_WIDTH) * 100}%`,
    top: `${(object.y / SLIDE_HEIGHT) * 100}%`,
    width: `${(object.width / SLIDE_WIDTH) * 100}%`,
    height: `${(object.height / SLIDE_HEIGHT) * 100}%`,
  };
}

function SlideObject({ object }: SlideObjectProps) {
  if (object.type === 'text') {
    const style: CSSProperties = {
      ...getPositionStyle(object),
      fontFamily: object.fontFamily,
      fontSize: `${(object.fontSize / SLIDE_WIDTH) * 100}cqw`,
      color: object.color,
      lineHeight: 1.2,
      whiteSpace: 'pre-wrap',
      overflow: 'hidden',
      overflowWrap: 'break-word',
    };

    return (
      <div className={styles.text} style={style}>
        {object.content}
      </div>
    );
  }

  return (
    <img
      className={styles.image}
      src={object.src}
      alt=""
      style={getPositionStyle(object)}
    />
  );
}

export default SlideObject;
