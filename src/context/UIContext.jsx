import { createContext, useContext } from 'react';

const UIContext = createContext({
  openCommand: () => {},
  openResume: () => {},
});

export function UIProvider({ value, children }) {
  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUI() {
  return useContext(UIContext);
}
