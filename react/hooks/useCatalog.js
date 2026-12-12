import { useEffect, useState } from 'react';
import { api } from '../utils/api.js';
export { useFavorites } from '../context/FavoritesContext.jsx';

export function useCatalog(category) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    setItems([]); setLoading(true); setError('');
    api('/services/' + encodeURIComponent(category))
      .then(data => { if (active) setItems(data); })
      .catch(e => { if (active) setError(e.message); })
      .finally(() => { if (active) setLoading(false); });
    return () => { active = false; };
  }, [category]);
  return { items, loading, error };
}
