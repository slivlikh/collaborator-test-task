import { createRoot } from 'react-dom/client';
import './style/styles.css';
import { App } from './App.tsx';

const appNode = document.getElementById('app');

if (appNode) {
  createRoot(appNode).render(<App />);
}
