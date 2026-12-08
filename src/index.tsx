import { createRoot } from 'react-dom/client';
import { App } from './components/App.js';
import {
  addEditorChangeHandler,
  getPreviewMode,
  getState,
  setInitialState,
  setPreviewMode,
} from './editor.js';
import { createTestPresentation } from './data.js';

// Устанавливаем начальное состояние
setInitialState(createTestPresentation());

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element is not found');
}

// Корневой компонент приложения
const root = createRoot(rootElement);

function renderApp(): void {
  const presentation = getState();

  if (!presentation) {
    return;
  }

  root.render(<App presentation={presentation} />);
}

// Первичная рендерка
renderApp();

// Подписываемся на изменения модели -- при каждом изменении перерисовываем приложение
addEditorChangeHandler(() => {
  renderApp();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && getPreviewMode()) {
    setPreviewMode(false);
  }
});
