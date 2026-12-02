'use client';

import React from 'react';
import Link from 'next/link';

export default function HomePrograms() {
    const programs = [
        {
            title: 'Teacher Training Education',
            img: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&q=80',
            desc: 'Empowering educators with modern pedagogies, classroom management, and child psychology from Early Childhood to Higher Education.',
            courses: '12+ Courses',
            tag: 'Pedagogy',
        },
        {
            title: 'Computer & IT Skills',
            img: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80',
            desc: 'Industry-aligned tech education covering Software Development, Networking, Data Management, Cyber Security, and Digital Literacy.',
            courses: '24+ Courses',
            tag: 'Technology',
        },
        {
            title: 'Health & Paramedical Science',
            img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80',
            desc: 'Critical allied healthcare training including Medical Lab Technology, Radiology, Nursing Assistance, and Hospital Administration.',
            courses: '18+ Courses',
            tag: 'Healthcare',
        },
        {
            title: 'Vocational Engineering',
            img: 'https://images.unsplash.com/photo-1581092335397-9583eb92d232?auto=format&fit=crop&q=80',
            desc: 'Practical, hands-on engineering programs in Civil, Mechanical, Electrical, and Automobile sectors focusing on technical competencies.',
            courses: '15+ Courses',
            tag: 'Engineering',
        },
        {
            title: 'Agriculture & Veterinary Science',
            img: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&q=80',
            desc: 'Sustainable farming techniques, modern agribusiness management, organic agriculture, and veterinary assistant certifications.',
            courses: '10+ Courses',
            tag: 'Agriculture',
        },
        {
            title: 'Hotel Management & Tourism',
            img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80',
            desc: 'Comprehensive hospitality training covering Culinary Arts, F&B Service, Front Office, and Travel & Tourism operations.',
            courses: '14+ Courses',
            tag: 'Hospitality',
        },
    ];

    const learningModes = [
        { icon: '💻', title: 'Online Education', desc: 'Interactive digital learning modules' },
        { icon: '📖', title: 'Open Learning', desc: 'Self-paced flexible study formats' },
        { icon: '📬', title: 'Distance Education', desc: 'Comprehensive postal & physical materials' },
        { icon: '🏭', title: 'Industry Apprenticeships', desc: 'Direct on-the-job practical exposure' },
    ];

    return (
        <section id="programs" className="py-16 sm:py-24 bg-[#F3F8FC] border-b border-[#E2E8F0]">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="home-reveal flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-10" style={{ '--reveal-delay': '80ms' } as React.CSSProperties}>
                    <div className="max-w-2xl">
                    <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#0F7B6C] mb-2.5">
                        <span className="w-5 h-0.5 bg-[#0F7B6C] rounded-full"></span>
                        Academic Sectors
                    </div>
                    <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0B2A4A] mb-3">
                        Vocational &amp; Skill <span className="text-[#0F7B6C]">Programmes</span>
                    </h2>
                    </div>
                    <p className="text-sm sm:text-base text-[#4A5568]">
                        High-demand certification and diploma programs designed to enhance employment opportunities in the modern economy.
                    </p>
                </div>

                {/* Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-14">
                    {programs.map((program, idx) => (
                        <div
                            key={idx}
                            className="home-reveal group bg-white rounded-[18px] overflow-hidden border border-[#DCE7F1] transition-all duration-500 hover:shadow-[0_20px_48px_rgba(11,42,74,0.16)] hover:-translate-y-2 flex flex-col justify-between"
                            style={{ '--reveal-delay': `${160 + idx * 90}ms` } as React.CSSProperties}
                        >
                            <div>
                                <div className="h-48 relative overflow-hidden bg-slate-100">
                                    <img
                                        src={program.img}
                                        alt={program.title}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-md text-[11px] font-bold text-[#0B2A4A] border border-[#CFE3F2] shadow-sm">
                                        {program.courses}
                                    </div>
                                    <div className="absolute top-3 right-3 bg-[#0F7B6C] text-white px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider shadow-sm">
                                        {program.tag}
                                    </div>
                                </div>

                                <div className="p-6">
                                    <h3 className="font-serif text-xl font-bold text-[#0B2A4A] mb-2.5 group-hover:text-[#0F7B6C] transition-colors">
                                        {program.title}
                                    </h3>
                                    <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed mb-4">
                                        {program.desc}
                                    </p>
                                </div>
                            </div>

                            <div className="px-6 pb-6 pt-0">
                                <Link
                                    href="/services/courses"
                                    className="inline-flex items-center text-xs font-bold uppercase tracking-wider text-[#0F7B6C] group-hover:text-[#E8920A] transition-colors"
                                >
                                    Explore Courses <span className="ml-1.5 group-hover:translate-x-1 transition-transform">→</span>
                                </Link>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Learning Modes Bar */}
                <div className="bg-[#F4FAFE] border border-[#CFE3F2] rounded-2xl p-6 sm:p-8">
                    <div className="text-center mb-6">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#E8920A]">Flexible Delivery</span>
                        <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#0B2A4A]">
                            Four Modern Learning Modes
                        </h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {learningModes.map((mode, idx) => (
                            <div
                                key={idx}
                                className="home-float bg-white p-4 rounded-xl border border-[#CFE3F2] text-center shadow-xs"
                                style={{ animationDelay: `${idx * 220}ms` }}
                            >
                                <div className="text-2xl mb-1.5">{mode.icon}</div>
                                <h4 className="font-bold text-sm text-[#0B2A4A] mb-1">{mode.title}</h4>
                                <p className="text-xs text-[#64748B]">{mode.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Bottom Action */}
                <div className="text-center mt-10">
                    <Link
                        href="/services/courses"
                        className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-[#0B2A4A] text-white rounded-lg font-bold text-sm hover:bg-[#0F7B6C] transition-colors shadow-sm"
                    >
                        <span>View Complete 100+ Course Directory</span>
                        <span>→</span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
