import { useEffect, useState } from 'react';
import { loadCatalog } from '../services/catalogService';

export function useCatalog() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [version, setVersion] = useState(0);
  useEffect(() => {
    let active = true;
    setError(null);
    loadCatalog().then(result => {
      if (active) setData(result);
    }).catch(() => {
      if (active) setError('Could not load learning content.');
    });
    return () => { active = false; };
  }, [version]);
  return { data, error, retry: () => setVersion(v => v + 1) };
}
