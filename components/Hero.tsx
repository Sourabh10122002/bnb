import Link from "next/link";
import { ArrowRight, Share2 } from "lucide-react";
import Image from "next/image";

export function Hero() {
    return (
        <section className="relative min-h-[600px] flex items-center pt-20 pb-32 overflow-hidden font-sans">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/images/landing.png"
                    alt="Campaign Background"
                    fill
                    className="object-cover object-center opacity-100"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#181A1E] via-[#181A1E]/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#181A1E] via-transparent to-transparent" />
            </div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="max-w-2xl">
                    <h1 className="mb-6 font-heading text-4xl uppercase leading-tight text-white sm:text-5xl lg:text-6xl text-shadow-lg">
                        BNB CHAIN
                        <br />
                        <span className="text-[#F0B90B]">AIRDROP ALLIANCE</span>
                        <br />
                        PROGRAM
                    </h1>

                    <p className="mb-8 text-lg text-gray-200 font-medium font-sans">
                        Introducing the BNB Chain Airdrop Alliance Program, tailored for
                        retroactive users on BSC and opBNB! It's our way of rewarding your
                        loyalty. Get set to enjoy the benefits!
                    </p>

                    <div className="flex flex-wrap items-center gap-4">
                        <Link
                            href="#"
                            className="inline-flex items-center gap-2 rounded-lg bg-[#fff] px-8 py-3 font-bold text-black transition-transform hover:scale-105 shadow-lg shadow-white/20"
                        >
                            View Rules
                        </Link>

                        <button className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/10 px-8 py-3 font-medium text-white transition-colors hover:bg-white/20 backdrop-blur-sm">
                            <Share2 className="h-5 w-5" />
                            Share
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
