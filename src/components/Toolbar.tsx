import type { Presentation } from '../types/presentation.js';
import { dispatch, setPreviewMode } from '../editor.js';
import {
  savePresentation,
  updatePresentationName,
} from '../functions/presentation.js';
import {
  addImageToActiveSlide,
  addSlideToPresentation,
} from '../actions.js';
import Button from './Button.js';
import TextInput from './TextInput.js';
import styles from './Toolbar.module.css';

type ToolbarProps = {
  presentation: Presentation;
};

function downloadPresentation(presentation: Presentation): void {
  const json = savePresentation(presentation);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const fileName = `${presentation.name || 'presentation'}.json`.replace(
    /[\\/:*?"<>|]/g,
    '_',
  );

  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function Toolbar({ presentation }: ToolbarProps) {
  function handleAddSlide(): void {
    dispatch(addSlideToPresentation);
  }

  function handleAddImage(): void {
    const imageUrl = window.prompt(
      'Введите URL изображения',
      'https://picsum.photos/400/300',
    );

    if (!imageUrl) {
      return;
    }

    dispatch(addImageToActiveSlide, {
      imageUrl,
      x: 100,
      y: 100,
      width: 400,
      height: 300,
    });
  }

  function handleSave(): void {
    downloadPresentation(presentation);
  }

  function handlePreview(): void {
    setPreviewMode(true);
  }

  return (
    <header className={styles.toolbar}>
      <div className={styles.brand}>Presentation Maker</div>

      <TextInput
        value={presentation.name}
        placeholder="Название презентации"
        onChange={(value) => dispatch(updatePresentationName, value)}
        className={styles.nameInput}
      />

      <div className={styles.actions}>
        <Button text="+ Слайд" onClick={handleAddSlide} />
        <Button text="+ Изображение" onClick={handleAddImage} />
        <Button text="Сохранить" onClick={handleSave} />
        <Button
          text="Предпросмотр"
          onClick={handlePreview}
          className={styles.previewButton}
        />
      </div>
    </header>
  );
}

export default Toolbar;
