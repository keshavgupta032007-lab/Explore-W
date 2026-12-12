import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { api } from '../utils/api.js';

const FavoritesContext = createContext(null);
export function FavoritesProvider({ children }) {
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [error, setError] = useState('');
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  useEffect(() => {
    let active = true;
    api('/favorites').then(ids => {
      if (active) { setFavoriteIds(ids); setReady(true); }
    }).catch(e => { if (active) setError(e.message); });
    return () => { active = false; };
  }, []);
  const handleToggleFavorite = useCallback(async id => {
    if (!ready || inFlight.current) return;
    inFlight.current = true; setBusy(true); setError('');
    try {
      const exists = favoriteIds.includes(id);
      await api(exists ? '/favorites/' + encodeURIComponent(id) : '/favorites',
        exists ? 'DELETE' : 'POST', exists ? undefined : { serviceId: id });
      setFavoriteIds(await api('/favorites'));
    } catch (e) { setError(e.message); }
    finally { inFlight.current = false; setBusy(false); }
  }, [ready, favoriteIds]);
  const value = useMemo(() => ({ favoriteIds, error, ready, busy, handleToggleFavorite }),
    [favoriteIds, error, ready, busy, handleToggleFavorite]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
export function useFavorites() {
  const value = useContext(FavoritesContext);
  if (!value) throw new Error('FavoritesProvider is required');
  return value;
}
