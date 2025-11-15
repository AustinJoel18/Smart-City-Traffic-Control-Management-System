import React, { createContext, useContext, useEffect, useState } from 'react';

const DemoRoleContext = createContext();

export const useDemoRole = () => {
  const ctx = useContext(DemoRoleContext);
  if (!ctx) {
    throw new Error('useDemoRole must be used within DemoRoleProvider');
  }
  return ctx;
};

const DEFAULT_ROLE = 'citizen';

export const DemoRoleProvider = ({ children }) => {
  const [role, setRole] = useState(DEFAULT_ROLE);

  useEffect(() => {
    const saved = localStorage.getItem('demo_role');
    if (saved) setRole(saved);
  }, []);

  const changeRole = (nextRole) => {
    setRole(nextRole);
    localStorage.setItem('demo_role', nextRole);
  };

  const value = { role, setRole: changeRole };
  return <DemoRoleContext.Provider value={value}>{children}</DemoRoleContext.Provider>;
};





