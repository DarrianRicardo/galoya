import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

// On a reload, start at the top instead of jumping back to the old scroll position,
// so the GAL OYA intro on the home page is always seen rather than playing off-screen.
// (Links to a section, like /#huts, still scroll to that section.)
if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
if (!window.location.hash) window.scrollTo(0, 0);

createRoot(document.getElementById('root')!).render(<App />);
