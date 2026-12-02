'use client';

import React from 'react';
import Link from 'next/link';

export default function HomeContactCTA() {
    return (
        <section className="py-16 sm:py-24 bg-white">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="home-sheen home-reveal relative rounded-3xl bg-gradient-to-br from-[#0B2A4A] via-[#123B66] to-[#075985] p-8 sm:p-12 lg:p-16 text-white overflow-hidden shadow-[0_20px_50px_rgba(11,42,74,0.2)]" style={{ '--reveal-delay': '100ms' } as React.CSSProperties}>
                    {/* Decorative ambient gradients */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-[#13A090]/20 rounded-full blur-3xl pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E8920A]/20 rounded-full blur-3xl pointer-events-none"></div>

                    <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                        <div className="lg:col-span-8">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-xs font-bold tracking-wider uppercase text-[#FDE68A] mb-4">
                                <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse"></span>
                                Admissions Open for 2026–27
                            </div>

                            <h2 className="font-serif text-2xl sm:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
                                Empower Your Future with <br className="hidden sm:inline" />
                                <span className="text-[#38BDF8]">Recognized Vocational</span>{' '}
                                <span className="text-[#FBBF24]">Skills</span>
                            </h2>

                            <p className="text-white/80 text-sm sm:text-base leading-relaxed mb-8 max-w-2xl">
                                Whether you are a student aspiring for job-ready skills, a working professional seeking career progression, or an educational institution looking to affiliate, NCVSTC is your trusted national partner.
                            </p>

                            <div className="flex flex-wrap items-center gap-4">
                                <Link
                                    href="/registration/online"
                                    className="inline-flex items-center gap-2 px-8 py-4 bg-[#E8920A] text-white font-bold text-sm rounded-xl hover:bg-[#C47A08] transition-all duration-300 shadow-[0_4px_20px_rgba(232,146,10,0.4)] hover:-translate-y-0.5"
                                >
                                    <span>Apply Online for Admission</span>
                                    <span>→</span>
                                </Link>

                                <Link
                                    href="/contact/contact-us"
                                    className="inline-flex items-center gap-2 px-8 py-4 bg-white/10 text-white border border-white/25 font-bold text-sm rounded-xl hover:bg-white/20 transition-all duration-300 backdrop-blur-sm"
                                >
                                    <span>Contact Helpdesk</span>
                                </Link>
                            </div>
                        </div>

                        <div className="lg:col-span-4">
                            <div className="bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 p-6 sm:p-8 flex flex-col gap-4 text-xs sm:text-sm">
                                <div className="font-bold text-base text-white border-b border-white/15 pb-3">
                                    National Office Contact
                                </div>
                                <div className="flex items-start gap-3">
                                    <span className="text-lg">📍</span>
                                    <span className="text-white/85 leading-relaxed">
                                        4/1958, Samiyapuram Koot Road, Pappireddipatti, Dharmapuri – 636905, Tamil Nadu
                                    </span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-lg">📞</span>
                                    <a href="tel:9585343052" className="text-white/85 hover:text-[#FBBF24] font-semibold transition-colors">
                                        9585343052
                                    </a>
                                </div>
                                <div className="flex items-center gap-3">
                                    <span className="text-lg">✉</span>
                                    <a href="mailto:info@ncvrtindia.org" className="text-white/85 hover:text-[#FBBF24] font-semibold transition-colors">
                                        info@ncvrtindia.org
                                    </a>
                                </div>
                                <div className="pt-2 border-t border-white/15 text-[11px] text-white/70">
                                    ⚡ Support Desks Active: Mon – Sat, 10:00 AM – 5:00 PM
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
