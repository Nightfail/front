import type { Presentation } from './types/presentation.js';

type Modifier<P = any> = (model: Presentation, params: P) => Presentation;

let currentPresentation: Presentation | null = null;
let editorChangeHandler: (() => void) | null = null;
let isPreviewMode = false;

/**
 * Устанавливает начальное состояние презентации.
 * Вызывается один раз при загрузке приложения.
 */
function setInitialState(presentation: Presentation): void {
  currentPresentation = presentation;
}

/**
 * Возвращает актуальное состояние презентации.
 * Вызывается из index.tsx для рендеринга.
 */
function getState(): Presentation | null {
  return currentPresentation;
}

function dispatch(modifier: Modifier, params: any = null): void {
  if (!currentPresentation) {
    console.error('State is not initialized! Call setInitialState first.');
    return;
  }

  currentPresentation = modifier(currentPresentation, params);

  if (editorChangeHandler) {
    editorChangeHandler();
  }
}

/**
 * Добавляет обработчик изменения модели редактора.
 * Вызывается при каждом изменении состояния.
 */
function addEditorChangeHandler(handler: () => void): void {
  editorChangeHandler = handler;
}

function setPreviewMode(mode: boolean): void {
  isPreviewMode = mode;

  if (editorChangeHandler) {
    editorChangeHandler();
  }
}

function getPreviewMode(): boolean {
  return isPreviewMode;
}

export {
  addEditorChangeHandler,
  dispatch,
  getPreviewMode,
  getState,
  setInitialState,
  setPreviewMode,
};
