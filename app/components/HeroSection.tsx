"use client";

import React, { useState } from "react";
import { motion, Variants, AnimatePresence } from "framer-motion";

export default function HeroSection() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    // Animation Variants
    const fadeInUp: Variants = {
        hidden: { opacity: 0, y: 25 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
    };

    const bentoStagger: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.12 },
        },
    };

    const mobileMenuVariants: Variants = {
        closed: { opacity: 0, height: 0, transition: { duration: 0.3, ease: "easeInOut" } },
        open: { opacity: 1, height: "auto", transition: { duration: 0.3, ease: "easeInOut" } },
    };

    return (
        <section className="relative w-full min-h-screen bg-slate-50 flex flex-col items-center justify-between px-4 sm:px-6 lg:px-8 py-6 md:py-8 overflow-hidden font-sans select-none">

            {/* --- ANIMATED MESH GRADIENT BACKGROUND --- */}
            <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
                {/* Top Left Blob: Shifts Red -> Purple -> Red */}
                <motion.div
                    animate={{
                        scale: [1, 1.15, 1],
                        x: [0, 30, 0],
                        y: [0, -20, 0],
                        backgroundColor: ["#f87171", "#c084fc", "#f87171"]
                    }}
                    transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -top-20 -left-20 w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full mix-blend-multiply filter blur-[60px] sm:blur-[80px] opacity-35"
                />
                {/* Top Right Blob: Shifts Emerald -> Blue -> Emerald */}
                <motion.div
                    animate={{
                        scale: [1, 1.1, 1],
                        x: [0, -30, 0],
                        y: [0, 30, 0],
                        backgroundColor: ["#34d399", "#60a5fa", "#34d399"]
                    }}
                    transition={{ duration: 14, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute -top-20 -right-20 w-[380px] sm:w-[600px] h-[380px] sm:h-[600px] rounded-full mix-blend-multiply filter blur-[70px] sm:blur-[90px] opacity-30"
                />
                {/* Bottom Left Blob: Shifts Blue -> Violet -> Blue */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        x: [0, 20, 0],
                        y: [0, 40, 0],
                        backgroundColor: ["#60a5fa", "#a78bfa", "#60a5fa"]
                    }}
                    transition={{ duration: 16, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute -bottom-40 -left-20 w-[380px] sm:w-[600px] h-[380px] sm:h-[600px] rounded-full mix-blend-multiply filter blur-[80px] sm:blur-[100px] opacity-35"
                />
                {/* Bottom Right Blob: Shifts Amber -> Pink -> Amber */}
                <motion.div
                    animate={{
                        scale: [1, 1.05, 1],
                        x: [0, -25, 0],
                        y: [0, -25, 0],
                        backgroundColor: ["#fbbf24", "#f472b6", "#fbbf24"]
                    }}
                    transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 3 }}
                    className="absolute bottom-[-100px] right-[5%] w-[320px] sm:w-[500px] h-[320px] sm:h-[500px] rounded-full mix-blend-multiply filter blur-[70px] sm:blur-[90px] opacity-40"
                />
            </div>

            {/* --- EXTENDED FLOATING NAVBAR --- */}
            <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="relative z-50 w-full max-w-5xl bg-white/70 backdrop-blur-md px-5 sm:px-6 py-3 rounded-[24px] sm:rounded-full shadow-[0_8px_30px_rgba(0,0,0,0.03)] border border-white/80 transition-all duration-300"
            >
                <div className="flex items-center justify-between w-full">
                    {/* Logo */}
                    <div className="flex items-center gap-1 font-extrabold text-xl sm:text-2xl tracking-tight text-[#0066FF] cursor-pointer">
                        QCU-MCS<span className="text-[10px] align-super font-normal ml-0.5">®</span>
                    </div>

                    {/* Desktop Links */}
                    <nav className="hidden md:flex items-center gap-8">
                        {["Events", "Board", "Partners", "Members"].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                className="text-sm font-semibold text-slate-600 hover:text-[#1A56DB] transition-colors duration-200 tracking-wide"
                            >
                                {item}
                            </a>
                        ))}
                    </nav>

                    {/* Desktop Button */}
                    <div className="hidden md:block">
                        <button className="bg-[#1A56DB] hover:bg-blue-700 text-white text-sm font-semibold px-6 py-2.5 rounded-full shadow-md transition-all active:scale-95">
                            Join Us
                        </button>
                    </div>

                    {/* Mobile Hamburger Trigger */}
                    <button
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        className="flex flex-col justify-center items-center w-8 h-8 md:hidden relative z-50 focus:outline-none gap-[5px]"
                        aria-label="Toggle Menu"
                    >
                        <motion.span
                            animate={isMenuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                            className="w-6 h-0.5 bg-slate-800 rounded-full block transform origin-center"
                        />
                        <motion.span
                            animate={isMenuOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                            className="w-6 h-0.5 bg-slate-800 rounded-full block"
                        />
                        <motion.span
                            animate={isMenuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                            className="w-6 h-0.5 bg-slate-800 rounded-full block transform origin-center"
                        />
                    </button>
                </div>

                {/* Mobile Navigation Drawer */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            variants={mobileMenuVariants}
                            initial="closed"
                            animate="open"
                            exit="closed"
                            className="md:hidden overflow-hidden w-full flex flex-col items-center mt-4"
                        >
                            <div className="w-full h-[1px] bg-slate-200/60 my-2" />
                            <nav className="flex flex-col items-center gap-4 py-3 w-full">
                                {["Events", "Board", "Partners", "Members"].map((item) => (
                                    <a
                                        key={item}
                                        href={`#${item.toLowerCase()}`}
                                        onClick={() => setIsMenuOpen(false)}
                                        className="text-base font-semibold text-slate-600 hover:text-[#1A56DB] transition-colors duration-150 py-1"
                                    >
                                        {item}
                                    </a>
                                ))}
                                <button
                                    onClick={() => setIsMenuOpen(false)}
                                    className="bg-[#1A56DB] hover:bg-blue-700 text-white text-sm font-semibold w-full py-3 mt-2 rounded-xl shadow-md"
                                >
                                    Join Us
                                </button>
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.header>

            {/* --- MAIN HERO CONTENT --- */}
            <motion.main
                variants={bentoStagger}
                initial="hidden"
                animate="visible"
                className="relative z-10 flex flex-col items-center text-center max-w-4xl my-auto px-2 sm:px-4 py-10 md:py-0"
            >
                {/* 300+ Badge */}
                <motion.div variants={fadeInUp} className="inline-flex items-center bg-white/50 backdrop-blur-sm border border-blue-200 rounded-full p-1 pr-3 sm:pr-4 mb-6 sm:mb-8 shadow-xs">
                    <span className="bg-[#1A56DB] text-white text-[10px] sm:text-xs font-bold px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-full flex items-center gap-1">
                        🚀 300+
                    </span>
                    <span className="text-[10px] sm:text-[11px] font-bold text-blue-800 uppercase tracking-wider ml-2">
                        Active Members
                    </span>
                </motion.div>

                {/* Main Typography Headline */}
                <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl md:text-6xl lg:text-[76px] font-semibold tracking-tight text-slate-900 leading-[1.15] sm:leading-[1.1] mb-6">
                    {/* Custom Proportional 'A' Graphic */}
                    <span className="inline-flex items-center relative mr-1">
                        <span className="inline-flex gap-[2px] sm:gap-0.5 mr-1 transform -skew-x-12 -translate-y-[2px] sm:-translate-y-1">
                            <span className="w-1 sm:w-1.5 md:w-2 h-9 sm:h-12 md:h-14 bg-amber-500 rounded-full" />
                            <span className="w-1 sm:w-1.5 md:w-2 h-9 sm:h-12 md:h-14 bg-yellow-400 rounded-full" />
                            <span className="w-1 sm:w-1.5 md:w-2 h-9 sm:h-12 md:h-14 bg-emerald-500 rounded-full" />
                            <span className="w-1 sm:w-1.5 md:w-2 h-9 sm:h-12 md:h-14 bg-blue-500 rounded-full" />
                        </span>
                        <span className="-ml-1.5 sm:-ml-3">Amplify</span>
                    </span>{" "}
                    <span className="text-[#1A56DB]">your growth</span>
                    <br className="hidden sm:inline" />
                    <span className="inline-block mt-1 sm:mt-2">with </span>{" "}
                    {/* Responsive Smart AI Capsule */}
                    <span className="inline-flex items-center border-[1.5px] sm:border-[2.5px] border-blue-500/80 rounded-full px-4 sm:px-6 py-0.5 sm:py-1 mx-1 sm:mx-2 bg-white/30 backdrop-blur-xs shadow-[0_4px_20px_rgba(37,99,235,0.04)] select-none">
                        <span className="font-extrabold tracking-wide bg-[linear-gradient(to_right,#F25022,#7FBA00,#00A4EF,#FFB900)] bg-clip-text text-transparent">
                            QCU-MCS
                        </span>
                    </span>{" "}
                    <span className="text-slate-900">Community</span>
                </motion.h1>

                {/* Sub-headline Text */}
                <motion.p variants={fadeInUp} className="text-gray-600 text-base sm:text-lg md:text-xl max-w-md sm:max-w-xl font-normal leading-relaxed mb-8 sm:mb-10 px-2">
                    Join 100+ students who are learning new skills, collaborating on projects, and building meaningful connections.
                </motion.p>

                {/* CTA Call To Action Buttons */}
                <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 w-full sm:w-auto px-4 sm:px-0">
                    <button className="bg-[#1A56DB] hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-600/20 text-white font-medium px-8 py-3.5 rounded-full transition-all active:scale-98 w-full sm:min-w-[180px]">
                        Join us
                    </button>
                    <button className="bg-white/60 hover:bg-white backdrop-blur-sm border border-gray-300 text-gray-700 font-medium px-8 py-3.5 rounded-full transition-all active:scale-98 w-full sm:min-w-[180px]">
                        View events
                    </button>
                </motion.div>
            </motion.main>

            {/* --- FOOTER LOGOS SECTION (INFINITE CAROUSEL) --- */}
            <motion.footer
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="relative z-10 w-full flex flex-col items-center gap-5 mt-auto pt-6 overflow-hidden"
            >
                <span className="text-[10px] sm:text-xs font-bold tracking-[0.15em] sm:tracking-[0.2em] text-gray-400 text-center uppercase px-4">
                    Growing Partnership Around The World
                </span>

                {/* Marquee Wrapper Container with Smooth Edge-Fading Mask */}
                {/* FIX: Removed 'grayscale hover:grayscale-0' to keep default colors */}
                <div className="w-full max-w-5xl overflow-hidden relative opacity-75 hover:opacity-100 transition-all duration-500 py-3 [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]">

                    {/* Infinite Scrolling Track */}
                    <motion.div
                        animate={{ x: ["0%", "-50%"] }}
                        transition={{ ease: "linear", duration: 20, repeat: Infinity }}
                        // FIX: Removed 'gap' and 'px-4' from parent to ensure 50% calculation is mathematically perfect
                        className="flex w-max"
                    >
                        {/* Render 2 sets of logos back-to-back for flawless seamless looping */}
                        {[...Array(2)].map((_, setIndex) => (
                            // FIX: Added 'pr-12 md:pr-20' to match the gap. This acts as the spacing between the 1st and 2nd set.
                            <div key={setIndex} className="flex items-center gap-12 md:gap-20 pr-12 md:pr-20 shrink-0">

                                {/* 1. GitHub */}
                                <div className="flex items-center gap-2 text-gray-800 font-semibold text-base sm:text-lg">
                                    <svg className="w-5 h-5 text-current" fill="currentColor" viewBox="0 0 24 24">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.008.069-.008 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.193 22 16.435 22 12.017 22 6.484 17.522 2 12 2z" />
                                    </svg>
                                    <span className="font-medium tracking-tight">GitHub</span>
                                </div>

                                {/* 2. Vercel */}
                                <div className="flex items-center gap-2 text-gray-900 font-bold text-base sm:text-lg">
                                    <svg className="w-4 h-4 text-current transform translate-y-[-1px]" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2L2 22h20L12 2z" />
                                    </svg>
                                    <span className="tracking-tight font-semibold">Vercel</span>
                                </div>

                                {/* 3. Figma */}
                                <div className="flex items-center gap-2 text-gray-800 font-semibold text-base sm:text-lg">
                                    <svg className="w-3.5 h-5 text-current" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2a4 4 0 00-4 4 4 4 0 000 1 4 4 0 00-4 4 4 4 0 004 4 4 4 0 000 1 4 4 0 004 4 4 4 0 004-4V6a4 4 0 00-4-4zm-4 4a2 2 0 114 0 2 2 0 01-4 0zm0 5a2 2 0 114 0 2 2 0 01-4 0zm4 7a2 2 0 11-2-2h2v2zm4-7a2 2 0 11-2 2V9a2 2 0 012 2zm0-5a2 2 0 11-2 2V4a2 2 0 012 2z" />
                                    </svg>
                                    <span className="font-medium tracking-tight">Figma</span>
                                </div>

                                {/* 4. Microsoft */}
                                <div className="flex items-center gap-2 text-gray-800 font-semibold text-base sm:text-lg">
                                    <div className="grid grid-cols-2 gap-[2px] w-4 h-4 shrink-0">
                                        <span className="bg-[#F25022]" />
                                        <span className="bg-[#7FBA00]" />
                                        <span className="bg-[#00A4EF]" />
                                        <span className="bg-[#FFB900]" />
                                    </div>
                                    <span className="font-medium tracking-tight">Microsoft</span>
                                </div>

                                {/* 5. Canva */}
                                <div className="flex items-center gap-1.5 text-gray-800 font-bold text-base sm:text-lg">
                                    <svg className="w-5 h-5 text-[#00C4CC]" fill="currentColor" viewBox="0 0 24 24">
                                        <circle cx="12" cy="12" r="10" />
                                        <path d="M11.5 7.5c-1.5 0-2.5 1-2.5 2.5s1 2.5 2.5 2.5 2.5-1 2.5-2.5-1-2.5-2.5-2.5z" className="opacity-40" fill="white" />
                                    </svg>
                                    <span className="font-bold tracking-tight bg-gradient-to-r from-[#7d2ae8] to-[#00c4cc] bg-clip-text text-transparent">Canva</span>
                                </div>

                            </div>
                        ))}
                    </motion.div>
                </div>
            </motion.footer>
        </section>
    );
}