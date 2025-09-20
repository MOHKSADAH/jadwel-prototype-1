import React, { createContext, useContext, useState } from 'react';

type ReactNode = React.ReactNode;

interface User {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    role: 'user' | 'admin' | 'guide';
}

interface AppContextType {
    user: User | null;
    setUser: (user: User | null) => void;
    isLoading: boolean;
    setIsLoading: (loading: boolean) => void;
    searchQuery: string;
    setSearchQuery: (query: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <AppContext.Provider
            value={{
                user,
                setUser,
                isLoading,
                setIsLoading,
                searchQuery,
                setSearchQuery,
            }}
        >
            {children}
        </AppContext.Provider>
    );
}

export function useApp() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useApp must be used within an AppProvider');
    }
    return context;
}
