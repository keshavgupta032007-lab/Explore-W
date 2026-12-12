import { Component, lazy, Suspense } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/react-components.css';
import './styles/react-pages.css';
import { FavoritesProvider } from './context/FavoritesContext.jsx';

const mountPoints = {
  'react-featured': lazy(() => import('./pages/FeaturedDestinations.jsx')),
  'react-packages': lazy(() => import('./pages/PackageExplorer.jsx')),
  'react-booking': lazy(() => import('./routing/BookingRoutes.jsx')),
  'react-results': lazy(() => import('./pages/ResultsPage.jsx')),
  'react-trips': lazy(() => import('./routing/TripRoutes.jsx')),
  'react-contact': lazy(() => import('./pages/ContactForm.jsx')),
  'react-profile': lazy(() => import('./pages/ProfilePage.jsx')),
};
class PageBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  componentDidCatch(error) { console.error('Explore-W page error', error); }
  render() {
    return this.state.failed ? <div role="alert"><p>Could not load this section.</p><button className="btn" onClick={() => window.location.reload()}>Reload page</button></div> : this.props.children;
  }
}
async function mount() {
  // The HTML session guard redirects unauthenticated users; wait before data calls.
  if (!(await window.ewSession)) return;
  for (const [id, Page] of Object.entries(mountPoints)) {
    const container = document.getElementById(id);
    if (!container) continue;
    const content = <Page service={container.dataset.service} />;
    createRoot(container).render(<PageBoundary><Suspense fallback={<p role="status">Loading section…</p>}>
      {['react-featured', 'react-packages'].includes(id) ? <FavoritesProvider>{content}</FavoritesProvider> : content}
    </Suspense></PageBoundary>);
  }
}
mount();
