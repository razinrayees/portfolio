import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { SiteData, DEFAULT_SITE_DATA, loadSiteData, saveSiteData, subscribeSiteData } from './firebase';

interface SiteContextValue {
  data: SiteData;
  loading: boolean;
  update: (newData: SiteData) => Promise<void>;
}

const SiteContext = createContext<SiteContextValue>({
  data: DEFAULT_SITE_DATA,
  loading: true,
  update: async () => {},
});

export function SiteProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(DEFAULT_SITE_DATA);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let unsub: (() => void) | undefined;
    (async () => {
      const initial = await loadSiteData();
      setData(initial);
      setLoading(false);
      unsub = subscribeSiteData((d) => setData(d));
    })();
    return () => {
      if (unsub) unsub();
    };
  }, []);

  const update = async (newData: SiteData) => {
    setData(newData);
    await saveSiteData(newData);
  };

  return (
    <SiteContext.Provider value={{ data, loading, update }}>
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}
