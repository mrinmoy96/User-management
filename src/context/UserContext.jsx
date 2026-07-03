import { createContext, useContext } from "react";
import { useUsers } from "../hooks/useUsers";

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const value = useUsers();
  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUserContext = () => {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error("useUserContext must be used within a UserProvider");
  }
  return ctx;
};
