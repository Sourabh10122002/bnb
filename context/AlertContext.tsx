"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import { cn } from "@/lib/utils";

type AlertType = "success" | "error" | "warning";

interface AlertContextType {
    showAlert: (message: string, type: AlertType) => void;
    hideAlert: () => void;
}

const AlertContext = createContext<AlertContextType | undefined>(undefined);

export function AlertProvider({ children }: { children: ReactNode }) {
    const [alert, setAlert] = useState<{ message: string; type: AlertType; isOpen: boolean }>({
        message: "",
        type: "success",
        isOpen: false,
    });

    const hideAlert = useCallback(() => {
        setAlert((prev) => ({ ...prev, isOpen: false }));
    }, []);

    const showAlert = useCallback((message: string, type: AlertType) => {
        setAlert({ message, type, isOpen: true });
        // Auto-dismiss after 3 seconds
        setTimeout(() => {
            setAlert((prev) => ({ ...prev, isOpen: false }));
        }, 3000);
    }, []);

    return (
        <AlertContext.Provider value={{ showAlert, hideAlert }}>
            {children}
            <AlertComponent
                isOpen={alert.isOpen}
                message={alert.message}
                type={alert.type}
                onClose={hideAlert}
            />
        </AlertContext.Provider>
    );
}

export function useAlert() {
    const context = useContext(AlertContext);
    if (context === undefined) {
        throw new Error("useAlert must be used within an AlertProvider");
    }
    return context;
}

// --- Visual Component ---

function AlertComponent({
    isOpen,
    message,
    type,
    onClose,
}: {
    isOpen: boolean;
    message: string;
    type: AlertType;
    onClose: () => void;
}) {
    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -20, scale: 0.95 }}
                    className="fixed top-6 left-1/2 -translate-x-1/2 z-[110] flex items-center gap-3 px-6 py-4 rounded-xl shadow-2xl backdrop-blur-md bg-[#181A1E]/95 border border-white/10 min-w-[320px] max-w-md"
                >
                    <div className={cn(
                        "p-2 rounded-full",
                        type === 'success' && "bg-green-500/10 text-green-500",
                        type === 'error' && "bg-red-500/10 text-red-500",
                        type === 'warning' && "bg-[#F0B90B]/10 text-[#F0B90B]"
                    )}>
                        {type === 'success' && <CheckCircle className="w-5 h-5" />}
                        {type === 'error' && <XCircle className="w-5 h-5" />}
                        {type === 'warning' && <AlertTriangle className="w-5 h-5" />}
                    </div>

                    <div className="flex-1">
                        <h4 className={cn(
                            "font-bold text-sm",
                            type === 'success' && "text-green-500",
                            type === 'error' && "text-red-500",
                            type === 'warning' && "text-[#F0B90B]"
                        )}>
                            {type === 'success' ? 'Success' : type === 'error' ? 'Error' : 'Warning'}
                        </h4>
                        <p className="text-sm text-gray-300 font-medium">
                            {message}
                        </p>
                    </div>

                    <button
                        onClick={onClose}
                        className="p-1 hover:bg-white/10 rounded-full transition-colors text-gray-500 hover:text-white"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
