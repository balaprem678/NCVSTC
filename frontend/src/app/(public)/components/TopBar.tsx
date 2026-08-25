'use client';

import React from 'react';
import Link from 'next/link';

export default function TopBar() {
    return (
        <div className="bg-[#F4FAFE] py-2 text-xs text-[#0B2A4A] border-b border-[#CFE3F2]">
            <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-2">
                <div className="flex items-center gap-1.5 text-center sm:text-left text-[#4A5568]">
                    <svg className="opacity-60 shrink-0 text-[#0F7B6C]" width="13" height="13" viewBox="0 0 12 12" fill="currentColor">
                        <path d="M6 0C3.79 0 2 1.79 2 4c0 3 4 8 4 8s4-5 4-8c0-2.21-1.79-4-4-4zm0 5.5C5.17 5.5 4.5 4.83 4.5 4S5.17 2.5 6 2.5 7.5 3.17 7.5 4 6.83 5.5 6 5.5z" />
                    </svg>
                    <span>4/1958, Samiyapuram Koot Road, Pappireddipatti, Dharmapuri – 636905, Tamil Nadu</span>
                </div>
                <div className="flex items-center gap-3.5 flex-wrap justify-center font-medium">
                    <a href="tel:9585343052" className="flex items-center gap-1 text-[#0B2A4A] hover:text-[#E8920A] transition-colors">
                        📞 <span>9585343052</span>
                    </a>
                    <span className="text-[#CBD5E1]">|</span>
                    <a href="mailto:info@ncvrtindia.org" className="flex items-center gap-1 text-[#0B2A4A] hover:text-[#E8920A] transition-colors">
                        ✉ <span>info@ncvrtindia.org</span>
                    </a>
                    <span className="text-[#CBD5E1] hidden sm:inline">|</span>
                    <Link href="/login" className="flex items-center gap-1 text-[#0F7B6C] hover:text-[#0B2A4A] font-bold transition-colors hidden sm:flex">
                        Student Portal
                    </Link>
                    <span className="text-[#CBD5E1] hidden sm:inline">|</span>
                    <Link href="/verify" className="flex items-center gap-1 text-[#E8920A] hover:text-[#C47A08] font-bold transition-colors hidden sm:flex">
                        Verify Certificate
                    </Link>
                </div>
            </div>
        </div>
    );
}
