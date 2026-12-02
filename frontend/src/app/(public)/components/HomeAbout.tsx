'use client';

import React from 'react';
import Link from 'next/link';

export default function HomeAbout() {
    const pillars = [
        {
            icon: '🎯',
            title: 'Skill Enhancement & Industry Alignment',
            desc: 'Curriculum designed closely with industrial requirements and modern workplace competencies.',
        },
        {
            icon: '🚀',
            title: 'Entrepreneurship & Incubation',
            desc: 'Empowering students to start their own enterprises and generate sustainable local employment.',
        },
        {
            icon: '🌍',
            title: 'Open & Distance Learning Reach',
            desc: 'Affordable, flexible vocational education accessible across both rural and urban communities in India.',
        },
        {
            icon: '💼',
            title: 'Career & Placement Support',
            desc: 'Continuous career guidance, industrial apprenticeships, and placement assistance for graduates.',
        },
    ];

    const stats = [
        { num: '25+', label: 'Years of Excellence', icon: '🏆', color: 'text-[#0B2A4A]' },
        { num: '100+', label: 'Vocational Courses', icon: '📚', color: 'text-[#0F7B6C]' },
        { num: '500+', label: 'Study & Exam Centres', icon: '🏢', color: 'text-[#E8920A]' },
        { num: '50,000+', label: 'Certified Professionals', icon: '🎓', color: 'text-[#0284C7]' },
    ];

    return (
        <section className="py-16 sm:py-24 bg-[#F8FAFC] border-b border-[#E2E8F0] relative overflow-hidden">
            {/* Ambient light gradient blobs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#E0F2FE]/40 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#E6F5F3]/50 rounded-full blur-3xl pointer-events-none"></div>

            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                    {/* Left Column: Story & Vision */}
                    <div className="home-reveal lg:col-span-7" style={{ '--reveal-delay': '100ms' } as React.CSSProperties}>
                        <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#0F7B6C] mb-3">
                            <span className="w-5 h-0.5 bg-[#0F7B6C] rounded-full"></span>
                            Statutory Profile &amp; Mission
                        </div>

                        <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2A4A] mb-5 leading-tight">
                            Committed to <span className="text-[#0F7B6C]">Accessible</span>, Industry-Driven{' '}
                            <span className="text-[#E8920A]">Vocational Education</span>
                        </h2>

                        <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-4">
                            <strong>NCVSTC</strong> (National Council for Vocational Skill Technology Council) operates as an autonomous council established under Article 29 &amp; 30(1) of the Constitution of India and incorporated under the Ministry of Corporate Affairs, Government of India.
                        </p>

                        <p className="text-sm sm:text-base text-[#4A5568] leading-relaxed mb-8">
                            We are committed to delivering practical, technology-enabled, and career-oriented skill training through Online, Open, and Distance Learning methodologies. Our framework prepares students to meet domestic and global industry standards with high professionalism.
                        </p>

                        {/* 4 Feature Pillars Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                            {pillars.map((p, idx) => (
                                <div
                                    key={idx}
                                    className="home-reveal bg-white p-4 rounded-xl border border-[#CFE3F2] shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
                                    style={{ '--reveal-delay': `${180 + idx * 70}ms` } as React.CSSProperties}
                                >
                                    <div className="text-2xl mb-2">{p.icon}</div>
                                    <h4 className="font-bold text-sm text-[#0B2A4A] mb-1">{p.title}</h4>
                                    <p className="text-xs text-[#64748B] leading-relaxed">{p.desc}</p>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-4">
                            <Link
                                href="/about/about-us"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-[#0F7B6C] text-white text-sm font-bold rounded-lg hover:bg-[#0B2A4A] transition-colors shadow-sm"
                            >
                                <span>Read Full About Us</span>
                                <span>→</span>
                            </Link>
                            <Link
                                href="/about/vision-mission"
                                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0B2A4A] border border-[#CFE3F2] text-sm font-bold rounded-lg hover:bg-[#E0F2FE] transition-colors"
                            >
                                <span>Vision &amp; Mission</span>
                            </Link>
                        </div>
                    </div>

                    {/* Right Column: Stats & Trust Card */}
                    <div className="lg:col-span-5">
                                <div className="home-float relative bg-[#0B2A4A] rounded-2xl border border-white/10 p-6 sm:p-8 shadow-[0_18px_50px_rgba(11,42,74,0.18)] overflow-hidden">
                                    <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#13A090]/20 blur-2xl"></div>
                                    <div className="relative">
                            <div className="border-b border-[#E2E8F0] pb-4 mb-6">
                                        <span className="text-xs font-bold uppercase tracking-wider text-[#FBBF24]">
                                    Proven Track Record
                                </span>
                                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
                                    Empowering the Nation
                                </h3>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mb-6">
                                {stats.map((s, idx) => (
                                    <div
                                        key={idx}
                                                className="bg-white/[0.08] p-4 rounded-xl border border-white/10 text-center backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/[0.13]"
                                    >
                                        <div className="text-2xl mb-1">{s.icon}</div>
                                                <div className="font-serif text-2xl sm:text-3xl font-bold text-white mb-1">
                                            {s.num}
                                        </div>
                                                <div className="text-[11px] sm:text-xs font-semibold text-white/60 uppercase tracking-wider">
                                            {s.label}
                                        </div>
                                    </div>
                                ))}
                            </div>

                                    <div className="bg-[#E8920A]/15 border border-[#FBBF24]/25 rounded-xl p-4 text-xs text-white/85 leading-relaxed">
                                <strong>Constitutional Protection:</strong> Guaranteed autonomous functioning under Article 29 &amp; 30(1), empowering minorities, youth, and women through skill technology education nationwide.
                            </div>
                                    </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}