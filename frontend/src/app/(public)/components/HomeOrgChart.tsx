'use client';

import React from 'react';
import Link from 'next/link';

export default function HomeOrgChart() {
    return (
        <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-[#E2E8F0] relative overflow-hidden">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="home-reveal text-center max-w-2xl mx-auto mb-14" style={{ '--reveal-delay': '80ms' } as React.CSSProperties}>
                    <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#0F7B6C] mb-2.5">
                        <span className="w-5 h-0.5 bg-[#0F7B6C] rounded-full"></span>
                        Governance Structure
                        <span className="w-5 h-0.5 bg-[#0F7B6C] rounded-full"></span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2A4A] mb-3">
                        Institutional <span className="text-[#0F7B6C]">Framework</span>
                    </h2>
                    <p className="text-sm sm:text-base text-[#4A5568]">
                        Standardized administrative and academic network ensuring uniform quality across the subcontinent.
                    </p>
                </div>

                {/* Tree Structure */}
                <div className="flex flex-col items-center max-w-4xl mx-auto">
                    {/* Top Level: Apex Body */}
                    <div className="home-reveal relative group" style={{ '--reveal-delay': '180ms' } as React.CSSProperties}>
                        <div className="bg-white text-center px-8 py-5 rounded-xl border-2 border-[#0B2A4A] shadow-[0_8px_24px_rgba(11,42,74,0.1)] transition-transform duration-300 hover:scale-105 min-w-[280px] sm:min-w-[340px]">
                            <div className="text-[#0F7B6C] text-xs font-bold tracking-widest uppercase mb-1">
                                Apex Autonomous Body
                            </div>
                            <div className="font-serif text-[#0B2A4A] font-bold text-2xl tracking-wider">
                                N C V S T C
                            </div>
                            <div className="text-[#64748B] text-xs font-semibold uppercase mt-1">
                                National Head Office
                            </div>
                        </div>
                    </div>

                    {/* Vertical Connector Line */}
                    <div className="w-0.5 h-10 bg-[#0F7B6C]"></div>

                    {/* Horizontal Cross Bar */}
                    <div className="w-[90%] sm:w-[75%] h-0.5 bg-[#0F7B6C] relative">
                        <div className="absolute top-0 left-0 w-3 h-3 rounded-full bg-[#0F7B6C] -translate-x-1/2 -translate-y-[5px]"></div>
                        <div className="absolute top-0 left-1/2 w-3.5 h-3.5 rounded-full bg-[#E8920A] -translate-x-1/2 -translate-y-[6px] shadow-sm"></div>
                        <div className="absolute top-0 right-0 w-3 h-3 rounded-full bg-[#0F7B6C] translate-x-1/2 -translate-y-[5px]"></div>
                    </div>

                    {/* Level 2 Nodes (SPO / ZRO / DRO) */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-[90%] sm:w-[75%] mt-0">
                        {/* Node 1: SPO */}
                        <div className="flex flex-col items-center">
                            <div className="w-0.5 h-6 bg-[#0F7B6C]"></div>
                            <div className="home-float bg-white border border-[#CFE3F2] text-center p-4 rounded-xl shadow-xs w-full hover:border-[#0F7B6C] hover:shadow-md transition-all">
                                <div className="text-[#E8920A] text-xs font-bold tracking-wider uppercase mb-1">
                                    S P O
                                </div>
                                <div className="font-bold text-[#0B2A4A] text-sm">
                                    State Programme Office
                                </div>
                                <div className="text-[11px] text-[#64748B] mt-1">State Level Operations</div>
                            </div>
                        </div>

                        {/* Node 2: ZRO */}
                        <div className="flex flex-col items-center">
                            <div className="w-0.5 h-6 bg-[#0F7B6C]"></div>
                            <div className="bg-white border border-[#CFE3F2] text-center p-4 rounded-xl shadow-xs w-full hover:border-[#0F7B6C] hover:shadow-md transition-all">
                                <div className="text-[#E8920A] text-xs font-bold tracking-wider uppercase mb-1">
                                    Z R O
                                </div>
                                <div className="font-bold text-[#0B2A4A] text-sm">
                                    Zonal Regional Office
                                </div>
                                <div className="text-[11px] text-[#64748B] mt-1">Zonal Coordination</div>
                            </div>
                        </div>

                        {/* Node 3: DRO */}
                        <div className="flex flex-col items-center">
                            <div className="w-0.5 h-6 bg-[#0F7B6C]"></div>
                            <div className="bg-white border border-[#CFE3F2] text-center p-4 rounded-xl shadow-xs w-full hover:border-[#0F7B6C] hover:shadow-md transition-all">
                                <div className="text-[#E8920A] text-xs font-bold tracking-wider uppercase mb-1">
                                    D R O
                                </div>
                                <div className="font-bold text-[#0B2A4A] text-sm">
                                    District Regional Office
                                </div>
                                <div className="text-[11px] text-[#64748B] mt-1">District Outreach</div>
                            </div>
                        </div>
                    </div>

                    {/* Vertical Connector to Level 3 */}
                    <div className="w-0.5 h-10 bg-gradient-to-b from-[#0F7B6C] to-[#E8920A] mt-4"></div>

                    {/* Level 3: Grassroots Delivery */}
                    <div className="bg-white border-2 border-[#E8920A] text-center px-8 py-5 rounded-xl shadow-[0_8px_24px_rgba(232,146,10,0.12)] min-w-[280px] sm:min-w-[360px]">
                        <div className="text-[#E8920A] text-xs font-bold tracking-widest uppercase mb-1">
                            Grassroots Academic Delivery
                        </div>
                        <div className="font-serif text-[#0B2A4A] font-bold text-xl">
                            VTCC / VTC &amp; Community Colleges
                        </div>
                        <div className="text-[#64748B] text-xs font-medium mt-1">
                            500+ Affiliated Vocational Training Study Centres Across India
                        </div>
                    </div>
                </div>

                <div className="text-center mt-10">
                    <Link
                        href="/about/organization-chart"
                        className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F7B6C] hover:text-[#0B2A4A] transition-colors"
                    >
                        <span>View Detailed Organization Hierarchy</span>
                        <span>→</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
