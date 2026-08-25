'use client';

import React from 'react';
import Link from 'next/link';

export default function QuickLinks() {
    const links = [
        {
            title: 'Verify Certificate',
            desc: 'Instant QR & enrollment verification for genuine student certificates',
            icon: '✅',
            href: '/verify',
            color: 'from-emerald-500 to-teal-600',
            badge: 'Online Portal',
            badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        },
        {
            title: 'Student Login',
            desc: 'Access your learning dashboard, admit cards, and course materials',
            icon: '🎓',
            href: '/login',
            color: 'from-sky-500 to-blue-600',
            badge: 'Student Area',
            badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
        },
        {
            title: 'Online Registration',
            desc: 'Apply for 2026–27 vocational diploma and certification programs',
            icon: '📝',
            href: '/registration/online',
            color: 'from-amber-500 to-orange-600',
            badge: 'Admissions Open',
            badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
        },
        {
            title: 'Exam Schedule & Centers',
            desc: 'Timetables, datesheet announcements, and national center locator',
            icon: '📅',
            href: '/examination/schedule',
            color: 'from-indigo-500 to-blue-700',
            badge: 'Examinations',
            badgeBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
        },
        {
            title: 'Curriculum & Question Bank',
            desc: 'Download syllabus, reference textbooks, and previous year test papers',
            icon: '📚',
            href: '/resources/syllabus',
            color: 'from-teal-600 to-cyan-700',
            badge: 'Academic',
            badgeBg: 'bg-teal-50 text-teal-700 border-teal-200',
        },
        {
            title: 'Examination Results',
            desc: 'View published session marks, grade sheets, and performance status',
            icon: '🏆',
            href: '/examination/result',
            color: 'from-rose-500 to-pink-600',
            badge: 'Results Live',
            badgeBg: 'bg-rose-50 text-rose-700 border-rose-200',
        },
    ];

    return (
        <section className="py-14 sm:py-18 bg-white border-b border-[#E2E8F0]">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center max-w-2xl mx-auto mb-12">
                    <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#0F7B6C] mb-2.5">
                        <span className="w-5 h-0.5 bg-[#0F7B6C] rounded-full"></span>
                        Quick Access Portal
                        <span className="w-5 h-0.5 bg-[#0F7B6C] rounded-full"></span>
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2A4A] mb-3">
                        Student &amp; Institutional <span className="text-[#0F7B6C]">Services</span>
                    </h2>
                    <p className="text-sm sm:text-base text-[#4A5568]">
                        Direct access to core statutory, academic, verification, and registration services.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {links.map((item, idx) => (
                        <Link
                            key={idx}
                            href={item.href}
                            className="group relative bg-[#FFFFFF] rounded-xl border border-[#CFE3F2] p-6 shadow-[0_4px_16px_rgba(11,42,74,0.05)] hover:shadow-[0_12px_32px_rgba(11,42,74,0.12)] hover:border-[#0F7B6C] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between"
                        >
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <div className="w-12 h-12 rounded-lg bg-[#F4FAFE] border border-[#CFE3F2] flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300 shadow-sm">
                                        {item.icon}
                                    </div>
                                    <span className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${item.badgeBg}`}>
                                        {item.badge}
                                    </span>
                                </div>
                                <h3 className="font-serif text-lg font-bold text-[#0B2A4A] group-hover:text-[#0F7B6C] transition-colors mb-2">
                                    {item.title}
                                </h3>
                                <p className="text-xs sm:text-sm text-[#4A5568] leading-relaxed mb-6">
                                    {item.desc}
                                </p>
                            </div>

                            <div className="flex items-center justify-between pt-4 border-t border-[#F1F5F9] text-xs font-bold text-[#0F7B6C] group-hover:text-[#E8920A] transition-colors">
                                <span>Access Portal</span>
                                <span className="transform group-hover:translate-x-1.5 transition-transform duration-300">
                                    →
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}