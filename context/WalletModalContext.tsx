"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Wallet } from 'lucide-react';
import { useConnect, useAccount, useDisconnect } from 'wagmi';
import { injected } from 'wagmi/connectors';
import { useAlert } from "@/context/AlertContext";

interface WalletModalContextType {
    isWalletModalOpen: boolean;
    openWalletModal: () => void;
    closeWalletModal: () => void;
    address?: string;
    isConnected: boolean;
    disconnect: () => void;
}

const WalletModalContext = createContext<WalletModalContextType | undefined>(undefined);

export function WalletModalProvider({ children }: { children: ReactNode }) {
    const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
    const { address, isConnected } = useAccount();
    const { disconnect } = useDisconnect();

    const openWalletModal = () => setIsWalletModalOpen(true);
    const closeWalletModal = () => setIsWalletModalOpen(false);

    return (
        <WalletModalContext.Provider value={{
            isWalletModalOpen,
            openWalletModal,
            closeWalletModal,
            address,
            isConnected,
            disconnect
        }}>
            {children}
            <ConnectWalletModal isOpen={isWalletModalOpen} onClose={closeWalletModal} />
        </WalletModalContext.Provider>
    );
}

export function useWalletModal() {
    const context = useContext(WalletModalContext);
    if (context === undefined) {
        throw new Error('useWalletModal must be used within a WalletModalProvider');
    }
    return context;
}

function ConnectWalletModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const { showAlert } = useAlert();
    const { connect } = useConnect({
        mutation: {
            onSuccess() {
                showAlert("Wallet connected successfully!", "success");
            },
            onError(error) {
                showAlert("Connection failed: " + error.message, "error");
            },
        },
    });

    // For now, we'll map all buttons to the 'injected' connector (MetaMask/Browser Wallet)
    // In a real app, you'd filter connectors from useConnect() 
    const handleConnect = () => {
        connect({ connector: injected() });
        onClose();
    };

    const wallets = [
        { name: "Binance Web3 Wallet" },
        { name: "MetaMask" },
        { name: "Trust Wallet" },
        { name: "WalletConnect" },
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    onClick={onClose}
                >
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="bg-[#181A1E] border border-white/10 rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl relative"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="flex items-center justify-between p-6 border-b border-white/10">
                            <h3 className="text-lg font-bold text-white">Connect Wallet</h3>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="p-4 space-y-3">
                            {wallets.map((wallet) => (
                                <button
                                    key={wallet.name}
                                    className="w-full flex items-center justify-between p-4 rounded-xl bg-[#2B2F36] hover:bg-[#373b44] transition-colors group text-left"
                                    onClick={handleConnect}
                                >
                                    <span className="font-medium text-white">{wallet.name}</span>
                                    <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-400 group-hover:text-white transition-colors">
                                        <Wallet className="w-4 h-4" />
                                    </div>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
