import { useEffect } from 'react';

export default function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Cuppa` : 'Cuppa — Coffee Brew Log & Tasting Board';
  }, [title]);
}
