"use client";

import { User } from "lucia";
import { createContext, useContext, useState } from "react";

interface ContextValueType {
    user: User | null;
}

interface ContextType extends ContextValueType{
    updateUser: (updatedUser: Partial<User>) => void;
}

const SessionContext = createContext<ContextType | undefined>(undefined);

export const SessionProvider = ({children, value}: React.PropsWithChildren<{value: ContextValueType}>) => {
    const [user, setUser] = useState<User | null>(value.user);

    const updateUser = (updatedUser: Partial<User>) => {
        setUser((prevUser) => (prevUser ? {...prevUser, ...updatedUser} : null));
    }
    
    return(
        <SessionContext.Provider value={{user, updateUser}}>
            {children}
        </SessionContext.Provider>
    );
}

export const useSession = () => {
    const context = useContext(SessionContext);
    if (context === undefined) {
        throw new Error("useSession must be used within SessionProvider");
    }
    return context;
}