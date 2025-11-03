import { createContext } from 'react';

export const AuthContext = createContext<{
  userToken: string | null;
  setUserToken: (token: string | null) => void;
}>({
  userToken: null,
  setUserToken: () => {},
});
