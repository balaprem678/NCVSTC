'use client';

import React from 'react';
import Link from 'next/link';
import './HomeHero.scss';

const HomeHero: React.FC = () => {
    return (
        <div className="ncvstc-hero-wrapper">
            {/* ========== HERO SECTION ========== */}
            <section className="hero-section">
                <div className="hero-bg-canvas">
                    <div className="ambient-orb orb-1"></div>
                    <div className="ambient-orb orb-2"></div>
                    <div className="ambient-orb orb-3"></div>
                    <div className="hero-grid-pattern"></div>
                </div>

                <div className="hero-container">
                    <div className="hero-layout">
                        {/* Left Content Column */}
                        <div className="hero-main-content">
                            <div className="hero-pill-badge">
                                <span className="pulsing-dot"></span>
                                <span className="badge-text">Empowering Skills • Building Careers</span>
                                <span className="shimmer-effect"></span>
                            </div>

                            <h1 className="hero-main-title">
                                Navigating Careers Through{' '}
                                <span className="highlight-teal">Skill</span> &amp;{' '}
                                <span className="highlight-amber">Vocational Education</span>
                            </h1>

                            <p className="hero-council-name">
                                NCVSTC – National Council for Vocational Skill Technology Council
                            </p>

                            <div className="hero-credential-badges">
                                <span className="cred-badge">
                                    <span className="cred-icon">🏛️</span>
                                    <span>Statutory Autonomous Body</span>
                                </span>
                                <span className="cred-badge">
                                    <span className="cred-icon">📜</span>
                                    <span>MCA Incorporated, Govt. of India</span>
                                </span>
                                <span className="cred-badge">
                                    <span className="cred-icon">⚖️</span>
                                    <span>Art. 29 &amp; 30(1) Mandate</span>
                                </span>
                            </div>

                            <p className="hero-description-lead">
                                Established under Article 29 &amp; 30(1) of the Constitution of India
                                and incorporated under the Ministry of Corporate Affairs, Government of India.
                            </p>

                            <div className="hero-mission-quote-card">
                                <div className="quote-accent-mark">“</div>
                                <p className="quote-body-text">
                                    NCVSTC is dedicated to promoting accessible, affordable, and career-oriented
                                    vocational education through Online, Open, and Distance Learning systems,
                                    empowering youth and working professionals across India and Asia.
                                </p>
                            </div>

                            <div className="hero-cta-group">
                                <Link href="/registration/online" className="btn-hero-primary">
                                    <span>Admissions Open 2026–27</span>
                                    <svg className="btn-arrow-icon" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor">
                                        <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                                <Link href="/services/courses" className="btn-hero-secondary">
                                    <span>Explore 100+ Courses</span>
                                    <svg className="btn-arrow-icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor">
                                        <path d="M9 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </Link>
                            </div>

                            {/* Trust badges footer */}
                            <div className="hero-trust-bar">
                                <div className="trust-item">
                                    <span className="trust-check">✓</span>
                                    <span>ISO 9001:2015 Certified</span>
                                </div>
                                <div className="trust-item">
                                    <span className="trust-check">✓</span>
                                    <span>Online Certificate Verification</span>
                                </div>
                                <div className="trust-item">
                                    <span className="trust-check">✓</span>
                                    <span>All-India Study Centres</span>
                                </div>
                            </div>
                        </div>

                        {/* Right Content Column: Floating Showcase Card */}
                        <div className="hero-showcase-column">
                            <div className="showcase-card">
                                <div className="showcase-image">
                                    <img src="/banners/about.jpg" alt="NCVSTC students and educators collaborating" />
                                    <div className="showcase-image-overlay" />
                                    <div className="showcase-status">
                                        <span className="status-live-dot" />
                                        Admissions 2026–27
                                    </div>
                                    <div className="showcase-caption">
                                        <span>Building careers</span>
                                        <strong>Skills that move India forward</strong>
                                    </div>
                                </div>
                                <div className="showcase-metrics">
                                    <div className="showcase-metric">
                                        <strong>100+</strong>
                                        <span>Career Courses</span>
                                    </div>
                                    <div className="showcase-metric">
                                        <strong>500+</strong>
                                        <span>Study Centres</span>
                                    </div>
                                    <div className="showcase-metric">
                                        <strong>50K+</strong>
                                        <span>Students Trained</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Smooth wave divider */}
                <div className="hero-bottom-curve">
                    <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M0,32 C288,75 576,80 864,53 C1152,27 1296,16 1440,32 L1440,80 L0,80 Z" fill="#F4FAFE" />
                    </svg>
                </div>
            </section>
        </div>
    );
};

export default HomeHero;
