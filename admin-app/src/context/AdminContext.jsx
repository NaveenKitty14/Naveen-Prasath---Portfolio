import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import {
  STORAGE_DATA_KEY,
  STORAGE_CONFIG_KEY,
  getInitialPortfolioState,
  getEffectiveCmsConfig,
  mergePortfolioData,
  deepClone
} from '../utils/cmsSync';
import { INITIAL_PORTFOLIO_DATA as BASE_DATA } from '../data/portfolioData';

const AdminContext = createContext(null);

export function AdminProvider({ children }) {
  const [data, setData] = useState(() => getInitialPortfolioState());
  const [cmsConfig, setCmsConfig] = useState(() => getEffectiveCmsConfig());

  const savePortfolioData = useCallback((nextData) => {
    const clean = mergePortfolioData(BASE_DATA, nextData);
    setData(clean);
    localStorage.setItem(STORAGE_DATA_KEY, JSON.stringify(clean));
    return clean;
  }, []);

  const updateCmsConfig = useCallback((nextCfg) => {
    setCmsConfig(nextCfg);
    localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(nextCfg));
  }, []);

  const resetPortfolioData = useCallback(() => {
    localStorage.removeItem(STORAGE_DATA_KEY);
    const fresh = deepClone(BASE_DATA);
    setData(fresh);
    return fresh;
  }, []);

  const value = useMemo(
    () => ({ data, cmsConfig, savePortfolioData, updateCmsConfig, resetPortfolioData }),
    [data, cmsConfig, savePortfolioData, updateCmsConfig, resetPortfolioData]
  );

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>;
}

export function useAdmin() {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used inside AdminProvider');
  return ctx;
}
