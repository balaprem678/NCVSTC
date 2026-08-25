'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';

export default function HomeTicker() {
    const announcements = [
        { text: 'Admissions Open for Academic Year 2026–27 – Enroll Online', href: '/registration/online', tag: 'ADMISSION' },
        { text: 'Examination Schedule Released for Upcoming Session', href: '/examination/schedule', tag: 'EXAM' },
        { text: 'Online Student Certificate & Marksheet Verification Active', href: '/verify', tag: 'VERIFY' },
        { text: 'New Skill Development Batches & Internship Applications Open', href: '/registration/internship', tag: 'TRAINING' },
    ];

    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % announcements.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [announcements.length]);

    return (
        <div className="w-full bg-[#F0F7FD] border-y border-[#CFE3F2] py-2.5 px-4 sm:px-6">
            <div className="max-w-[1320px] mx-auto flex flex-col md:flex-row items-center justify-between gap-2.5">
                {/* Left Badge & Active Item */}
                <div className="flex items-center gap-3 w-full md:w-auto overflow-hidden">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#0F7B6C] text-white rounded-md text-xs font-bold tracking-wider uppercase shrink-0 shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-[#34D399] animate-pulse"></span>
                        Latest Updates
                    </div>

                    <div className="relative flex-1 md:w-[600px] lg:w-[720px] h-6 overflow-hidden">
                        {announcements.map((item, idx) => (
                            <div
                                key={idx}
                                className={`absolute inset-0 flex items-center transition-all duration-500 ease-in-out ${
                                    idx === currentIndex
                                        ? 'opacity-100 translate-y-0 pointer-events-auto'
                                        : 'opacity-0 translate-y-4 pointer-events-none'
                                }`}
                            >
                                <span className="inline-block px-1.5 py-0.5 mr-2 text-[10px] font-bold rounded bg-[#E0F2FE] text-[#075985] border border-[#BAE6FD]">
                                    {item.tag}
                                </span>
                                <Link
                                    href={item.href}
                                    className="text-xs sm:text-sm font-semibold text-[#0B2A4A] hover:text-[#E8920A] transition-colors truncate"
                                >
                                    {item.text} <span className="text-[#E8920A] font-bold ml-1">→</span>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Quick Actions */}
                <div className="hidden lg:flex items-center gap-3 shrink-0 text-xs font-bold">
                    <Link
                        href="/examination/schedule"
                        className="text-[#075985] hover:text-[#0B2A4A] transition-colors"
                    >
                        Exam Dates
                    </Link>
                    <span className="text-[#94A3B8]">|</span>
                    <Link
                        href="/verify"
                        className="text-[#0F7B6C] hover:text-[#0B2A4A] transition-colors"
                    >
                        Verify Portal
                    </Link>
                    <span className="text-[#94A3B8]">|</span>
                    <Link
                        href="/contact"
                        className="text-[#E8920A] hover:text-[#C47A08] transition-colors"
                    >
                        Helpdesk Support
                    </Link>
                </div>
            </div>
        </div>
    );
}
