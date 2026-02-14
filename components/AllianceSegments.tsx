"use client";


import { useState } from "react";
import { cn } from "@/lib/utils";
import { useWalletModal } from "@/context/WalletModalContext";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, SearchX, X } from "lucide-react";
import Image from "next/image";

const chapters = ["Chapter 3", "Chapter 2", "Chapter 1"];

const projects = [
    { name: "PancakeSwap", image: "/images/metay.png" },
    { name: "Venus", image: "/images/alaya-ai.png" },
    { name: "Solv", image: "/images/meet48.png" },
    { name: "Magpie", image: "/images/revox.png" },
    { name: "Polyhedra", image: "/images/mummy.jpeg" },
    { name: "Kiloex", image: "/images/xterio.jpeg" },
];

const level1Addresses = [
    "0x4333e265a5640af11b8194cf75fe4defafdec776",
    "0x45082f8cfb86c7b5eedf4cc8fe061d016727093a",
    "0x11b5caf3ad10d3f4384cdb8ea46f525802d52113",
    "0xa0bb394be5cc8783bd1f00a3843088791b5242a7",
    "0x5d52368df5106d97b2bf9a430e2f7e04caf98426",
    "0xa989211afe9d26302588559565419092b81cdd4c",
    "0x86328d06e7ade13d4aaf9432f9ea97ac5b594f6a"
];

const level2Addresses = [
    "0x72a3e265a5640af11b8194cf75fe4defafdec889",
    "0x99082f8cfb86c7b5eedf4cc8fe061d016727011b",
    "0x22b5caf3ad10d3f4384cdb8ea46f525802d5222c",
    "0xb1bb394be5cc8783bd1f00a3843088791b5243d8",
    "0x6e52368df5106d97b2bf9a430e2f7e04caf98537",
    "0xc889211afe9d26302588559565419092b81cdd5e",
    "0x97328d06e7ade13d4aaf9432f9ea97ac5b594f7b"
];

export function AllianceSegments() {
    const [activeChapter, setActiveChapter] = useState("Chapter 3");
    const [partBTab, setPartBTab] = useState("Ongoing");
    const [activeLevel, setActiveLevel] = useState("Level 1");
    const [showModal, setShowModal] = useState(false);
    const { openWalletModal } = useWalletModal();

    const currentAddresses = activeLevel === "Level 1" ? level1Addresses : level2Addresses;
    const totalCount = activeLevel === "Level 1" ? "12,092" : "5,431";

    return (
        <section className="py-20 bg-[#181A1E] font-sans">
            <div className="container mx-auto px-4 max-w-5xl">

                {/* Chapters Tabs */}
                <div className="flex border-b border-white/10 mb-0 overflow-x-auto scrollbar-hide">
                    {chapters.map((chapter) => (
                        <button
                            key={chapter}
                            onClick={() => setActiveChapter(chapter)}
                            className={cn(
                                "relative px-8 md:px-10 py-4 text-base md:text-lg font-bold transition-colors rounded-t-2xl whitespace-nowrap",
                                activeChapter === chapter
                                    ? "bg-[#23272F] text-white border-t border-x border-white/10"
                                    : "text-gray-500 hover:text-gray-300"
                            )}
                        >
                            {chapter}
                        </button>
                    ))}
                </div>

                {/* Main Card */}
                <div className="bg-[#23272F] rounded-b-2xl rounded-tr-2xl border-x border-b border-white/10 p-6 md:p-12 min-h-[400px] flex flex-col items-center text-center">

                    <h2 className="text-xl md:text-2xl font-medium text-white mb-8 md:mb-10">Airdrop Alliance Members</h2>

                    {/* Project Logos Marquee */}
                    <div className="w-full max-w-4xl mx-auto mb-12 md:mb-16 overflow-hidden relative fade-mask-x">
                        <motion.div
                            className="flex items-center gap-8 w-max"
                            animate={{ x: "-50%" }}
                            transition={{
                                ease: "linear",
                                duration: 20,
                                repeat: Infinity,
                            }}
                        >
                            {[...projects, ...projects].map((project, idx) => (
                                <div
                                    key={idx}
                                    className="w-20 h-20 md:w-24 md:h-24 flex-shrink-0 rounded-full flex items-center justify-center shadow-lg bg-[#181A1E] border border-white/5 relative overflow-hidden group cursor-pointer"
                                    title={project.name}
                                >
                                    <div className="absolute inset-2 rounded-full bg-[#2B2F36] flex items-center justify-center overflow-hidden">
                                        <Image
                                            src={project.image}
                                            alt={project.name}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>

                    <div className="w-full h-px bg-white/5 mb-10" />

                    {/* Challenges Section */}
                    <div className="w-full">
                        <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-white/5 text-gray-400 text-sm mb-4 border border-white/5">
                            Part A
                        </div>

                        <h3 className="text-3xl font-medium text-white mb-4">
                            Defi Challenges for you to Win <span className="text-[#F0B90B]">Airdrop Rewards</span>
                        </h3>

                        <p className="text-gray-400 max-w-2xl mx-auto mb-8">
                            Complete one of the tasks below to receive Level 1 or 2 airdrop rewards from 12 June, 12 PM UTC to 26 June, 12 PM UTC.
                        </p>

                        <button className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg border border-white/20 text-white hover:bg-white/5 transition-colors text-sm font-medium mb-12">
                            View rules
                        </button>

                        {/* Leaderboard & Connect Section */}
                        <div className="bg-[#181A1E] rounded-2xl border border-white/10 p-1 max-w-4xl mx-auto">

                            {/* Inner Tabs */}
                            {/* Inner Tabs */}
                            <div className="flex justify-center pt-6 pb-6">
                                <div className="inline-flex rounded-lg bg-[#2B2F36] p-1">
                                    <button
                                        onClick={() => setActiveLevel("Level 1")}
                                        className={cn(
                                            "px-6 py-2 text-sm font-medium rounded-md transition-colors",
                                            activeLevel === "Level 1"
                                                ? "bg-[#373b44] text-white shadow-sm"
                                                : "text-gray-400 hover:text-white"
                                        )}
                                    >
                                        Level 1 airdrop
                                    </button>
                                    <button
                                        onClick={() => setActiveLevel("Level 2")}
                                        className={cn(
                                            "px-6 py-2 text-sm font-medium rounded-md transition-colors",
                                            activeLevel === "Level 2"
                                                ? "bg-[#373b44] text-white shadow-sm"
                                                : "text-gray-400 hover:text-white"
                                        )}
                                    >
                                        Level 2 airdrop
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-6 md:p-10 border-t border-white/5">
                                {/* Left: Address Table */}
                                <div className="border border-white/10 rounded-xl bg-[#1e2024]/50 overflow-hidden">
                                    <div className="flex justify-between items-center text-xs text-gray-400 uppercase font-medium p-4 border-b border-white/10 bg-[#23272F]">
                                        <span>Address</span>
                                        <span>Total {totalCount} addresses</span>
                                    </div>
                                    <div className="divide-y divide-white/5">
                                        {currentAddresses.map((addr, idx) => (
                                            <div key={idx} className="px-4 py-3.5 text-sm text-gray-500 font-mono truncate hover:bg-white/5 transition-colors">
                                                {addr}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="p-4 border-t border-white/10 text-center">
                                        <button
                                            onClick={() => setShowModal(true)}
                                            className="text-sm text-gray-400 underline hover:text-white transition-colors"
                                        >
                                            Show more
                                        </button>
                                    </div>
                                </div>

                                {/* Right: Reward Checker */}
                                <div className="flex flex-col items-center justify-center relative min-h-[400px]">
                                    <div className="mb-8 relative w-80 h-80 flex items-center justify-center">
                                        <Image
                                            src="/images/parachute.png"
                                            alt="Airdrop Parachute"
                                            fill
                                            className="object-contain drop-shadow-[0_0_50px_rgba(240,185,11,0.3)]"
                                            priority
                                        />
                                    </div>

                                    <button
                                        onClick={openWalletModal}
                                        className="bg-white text-black font-bold px-8 py-3 rounded-lg hover:scale-105 transition-transform shadow-lg shadow-white/10 z-20"
                                    >
                                        Connect wallet to check result
                                    </button>
                                </div>
                            </div>

                        </div>

                        {/* Part B Section */}
                        <div className="w-full pt-16 border-t border-white/5 mt-16">
                            <div className="flex flex-col items-center mb-12">
                                <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full bg-[#2B2F36] text-gray-400 text-sm mb-4 border border-white/5">
                                    Part B
                                </div>
                                <h3 className="text-3xl font-medium text-white mb-2 text-center">
                                    Complete Tasks to <span className="text-[#F0B90B]">unlock extra rewards</span>
                                </h3>
                                <p className="text-gray-400 text-sm">
                                    Check out the campaign details for each Airdrop Alliance Member below!
                                </p>
                            </div>

                            {/* Part B Tabs */}
                            <div className="flex justify-start md:justify-center mb-16 border-b border-white/10 overflow-x-auto scrollbar-hide">
                                {["Ongoing", "Upcoming", "Ended"].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setPartBTab(tab)}
                                        className={cn(
                                            "relative px-6 md:px-12 py-4 text-base md:text-lg font-medium transition-colors whitespace-nowrap",
                                            partBTab === tab ? "text-white" : "text-gray-500 hover:text-gray-300"
                                        )}
                                    >
                                        {tab}
                                        {partBTab === tab && (
                                            <motion.div
                                                layoutId="activePartBTab"
                                                className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F0B90B]"
                                            />
                                        )}
                                    </button>
                                ))}
                            </div>

                            {/* Empty State */}
                            <div className="flex flex-col items-center justify-center py-12">
                                <div className="w-16 h-16 mb-4 flex items-center justify-center rounded-2xl bg-[#2B2F36] text-gray-500">
                                    <SearchX className="w-8 h-8 opacity-50" />
                                </div>
                                <h4 className="text-gray-400 text-lg font-medium mb-1">No Results Found</h4>
                                <p className="text-gray-600 text-sm">There are no campaign events.</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {showModal && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                        onClick={() => setShowModal(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-[#181A1E] border border-white/10 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            {/* Modal Header */}
                            <div className="flex items-center justify-between p-6 border-b border-white/10">
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => setActiveLevel("Level 1")}
                                        className={cn(
                                            "px-4 py-1.5 rounded-lg text-sm font-medium transition-colors",
                                            activeLevel === "Level 1" ? "bg-[#2B2F36] text-white" : "text-gray-400 hover:text-white"
                                        )}
                                    >
                                        Level 1
                                    </button>
                                    <button
                                        onClick={() => setActiveLevel("Level 2")}
                                        className={cn(
                                            "px-4 py-1.5 rounded-lg text-sm font-medium transition-colors",
                                            activeLevel === "Level 2" ? "bg-[#2B2F36] text-white" : "text-gray-400 hover:text-white"
                                        )}
                                    >
                                        Level 2
                                    </button>
                                </div>
                                <button
                                    onClick={() => setShowModal(false)}
                                    className="p-2 hover:bg-white/10 rounded-full transition-colors text-gray-400 hover:text-white"
                                >
                                    <X className="w-6 h-6" />
                                </button>
                            </div>

                            {/* Modal Content */}
                            <div className="p-6">
                                <div className="flex justify-between text-xs text-gray-400 uppercase font-medium mb-4 px-2">
                                    <span>Address</span>
                                    <span>Total {totalCount} addresses</span>
                                </div>

                                <div className="relative">
                                    {/* Blurred List */}
                                    <div className="space-y-2 select-none pointer-events-none filter blur-[4px]">
                                        {Array.from({ length: 10 }).map((_, idx) => (
                                            <div key={idx} className="bg-white/5 rounded-lg px-4 py-3 text-sm text-gray-500 font-mono border border-white/5 opacity-50">
                                                {currentAddresses[idx % currentAddresses.length]}...
                                            </div>
                                        ))}
                                    </div>

                                    {/* Overlay Button */}
                                    <div className="absolute inset-0 flex items-center justify-center z-10 w-full">
                                        <button
                                            onClick={openWalletModal}
                                            className="bg-white text-black font-bold px-8 py-3 rounded-lg hover:scale-105 transition-transform shadow-lg shadow-white/10"
                                        >
                                            Connect wallet to see result
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
