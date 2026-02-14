"use client";

import Link from "next/link";
import { Search, User } from "lucide-react";
import { cn } from "@/lib/utils";

import { useWalletModal } from "@/context/WalletModalContext";
import Image from "next/image";

export function Header() {
    const { openWalletModal, isConnected, address } = useWalletModal();

    return (
        <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#181A1E]/80 backdrop-blur-md">
            <div className="container mx-auto flex h-16 items-center justify-between px-4">
                {/* Logo Section */}
                <div className="flex items-center gap-8">
                    <Link href="/" className="flex items-center">
                        <Image src="/icon.png" alt="Logo" width={160} height={160} />
                    </Link>

                    <nav className="hidden md:flex items-center gap-6">
                        {["All dApps", "Campaign", "Red Alarm", "Discover"].map((item) => (
                            <Link
                                key={item}
                                href="#"
                                className={cn(
                                    "text-sm font-medium transition-colors hover:text-[#F0B90B]",
                                    item === "Campaign" ? "text-white" : "text-gray-400"
                                )}
                            >
                                {item}
                            </Link>
                        ))}
                    </nav>
                </div>

                {/* Right Section */}
                <div className="flex items-center gap-4">
                    <div className="relative hidden md:block">
                        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="h-9 w-64 rounded-full bg-[#2B2F36] pl-9 pr-4 text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#F0B90B]"
                        />
                    </div>

                    {isConnected && address ? (
                        <div className="flex items-center gap-2 rounded-full bg-[#2B2F36] px-4 py-2 text-sm font-medium text-white border border-[#F0B90B]/50">
                            <span className="w-2 h-2 rounded-full bg-[#F0B90B] animate-pulse" />
                            {address.slice(0, 6)}...{address.slice(-4)}
                        </div>
                    ) : (
                        <button
                            onClick={openWalletModal}
                            className="flex items-center gap-2 rounded-full bg-[#2B2F36] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#373A40]"
                        >
                            <User className="h-4 w-4" />
                            <span>Connect</span>
                        </button>
                    )}
                </div>
            </div>
        </header>
    );
}
