import Link from "next/link";
import { Twitter, Disc, Github, Newspaper } from "lucide-react";
import Image from "next/image";

const socialLinks = [
    { icon: Twitter, href: "https://twitter.com/BNBCHAIN" },
    { icon: Newspaper, href: "https://t.me/BNBChain_announcements" }, // Telegram placeholder
    { icon: Disc, href: "https://discord.com/invite/bnbchain" },
    { icon: Github, href: "https://github.com/bnb-chain" },
];

export function Footer() {
    return (
        <footer className="bg-[#181A1E] border-t border-white/5 text-gray-400 pt-12 pb-8 font-sans">
            <div className="container mx-auto px-4">
                {/* Top Section: Disclaimer */}
                <div className="mb-12 border-b border-white/5 pb-8">
                    <h2 className="font-bold text-white">Disclaimer</h2>
                    <p className="text-md text-white-500 leading-relaxed">
                        Digital asset prices can be volatile. The value of your investment may go down or up and you may not get back the amount invested. You are solely responsible for your investment decisions and BNB Chain is not liable for any losses you may incur. Past performance is not a reliable predictor of future performance. You should only invest in products you are familiar with and where you understand the risks. You should carefully consider your investment experience, financial situation, investment objectives and risk tolerance and consult an independent financial adviser prior to making any investment. This material should not be construed as financial advice. For more information, see our Terms of Use.
                    </p>
                </div>

                {/* Middle Section: Logo/Socials + Links Grid */}
                <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-12">

                    {/* Logo & Description Column */}
                    <div className="lg:w-1/3">
                        <Link href="/" className="flex items-center gap-2">
                            <Image src="/icon.png" alt="Logo" width={160} height={160} />
                        </Link>
                        <p className="text-sm text-gray-400 mb-6 leading-relaxed max-w-sm">
                            Provides top decentralized apps (dApps) on BNB Smart Chain, opBNB and Greenfield.
                        </p>
                        <div className="flex items-center gap-4">
                            {socialLinks.map((item, idx) => (
                                <Link
                                    key={idx}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-2 -ml-2 first:ml-0 rounded-full hover:bg-white/5 hover:text-[#F0B90B] transition-colors"
                                >
                                    <item.icon className="h-5 w-5" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div className="flex-1 grid grid-cols-2 md:grid-cols-3 gap-8">
                        <div>
                            <h4 className="font-bold text-white mb-6">dApps</h4>
                            <ul className="space-y-4 text-sm">
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Explore all dApps</Link></li>
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">New Listings</Link></li>
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Top DeFi Protocols</Link></li>
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Top Blockchain Games</Link></li>
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Top NFT Projects</Link></li>
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Top Social dApps</Link></li>
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Top Infra and Tools</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-white mb-6">Service</h4>
                            <ul className="space-y-4 text-sm">
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Featured Activities</Link></li>
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Risk Scanner</Link></li>
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Risky dApps</Link></li>
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Risky Smart Contracts</Link></li>
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Submit your dApps</Link></li>
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Submit your campaigns</Link></li>
                            </ul>
                        </div>

                        <div>
                            <h4 className="font-bold text-white mb-6">About</h4>
                            <ul className="space-y-4 text-sm">
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Support</Link></li>
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Telegram Mini App</Link></li>
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Terms of use</Link></li>
                                <li><Link href="#" className="hover:text-[#F0B90B] transition-colors">Disclaimer</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Section: Copyright */}
                <div className="border-t border-white/5 pt-8">
                    <p className="text-xs text-gray-600">
                        © {new Date().getFullYear()} BNB Chain. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
}
