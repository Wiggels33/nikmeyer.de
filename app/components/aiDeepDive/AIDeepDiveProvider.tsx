'use client';
import React, {createContext, useCallback, useContext, useMemo, useState} from "react";

interface AIDeepDiveContextValue {
    isOpen: boolean;
    open: () => void;
    close: () => void;
}

const AIDeepDiveContext = createContext<AIDeepDiveContextValue | null>(null);

export const AIDeepDiveProvider = ({children}: {children: React.ReactNode}) => {
    const [isOpen, setIsOpen] = useState(false);

    const open = useCallback(() => setIsOpen(true), []);
    const close = useCallback(() => setIsOpen(false), []);

    const value = useMemo(() => ({isOpen, open, close}), [isOpen, open, close]);

    return (
        <AIDeepDiveContext.Provider value={value}>
            {children}
        </AIDeepDiveContext.Provider>
    );
};

export const useAIDeepDive = (): AIDeepDiveContextValue => {
    const ctx = useContext(AIDeepDiveContext);
    if (!ctx) {
        throw new Error("useAIDeepDive must be used within an AIDeepDiveProvider");
    }
    return ctx;
};
