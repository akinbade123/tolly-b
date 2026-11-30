import { useEffect } from 'react';

const BASE = 'TollyB Crunches';

export default function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | ${BASE}` : `${BASE} | Premium Nigerian Snacks & Food Hampers`;
  }, [title]);
}
