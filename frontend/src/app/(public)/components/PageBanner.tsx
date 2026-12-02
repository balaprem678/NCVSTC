'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import './PageBanner.scss';

const pageImages: Record<string, string> = {
    '/about': '/banners/about.jpg',
    '/about/about-us': '/banners/about-us.jpg',
    '/about/branches': '/banners/branches.jpg',
    '/about/director-message': '/banners/director.jpg',
    '/about/office': '/banners/office.jpg',
    '/about/office/dro': '/banners/district-office.jpg',
    '/about/office/spo': '/banners/state-office.jpg',
    '/about/office/zonal': '/banners/zonal-offices.jpg',
    '/about/organization-chart': '/banners/organization-chart.jpg',
    '/about/vision-mission': '/banners/vision.jpg',
    '/committees': '/banners/committees.jpg',
    '/contact': '/banners/contact.jpg',
    '/contact/contact-us': '/banners/contact-us.jpg',
    '/contact/gallery': '/banners/contact-gallery.jpg',
    '/contact/payment-method': '/banners/payment.jpg',
    '/gallery': '/banners/gallery.jpg',
    '/course': '/banners/course.jpg',
    '/examination': '/banners/exams.jpg',
    '/examination/center': '/banners/exam-center.jpg',
    '/examination/result': '/banners/results.jpg',
    '/examination/schedule': '/banners/schedule.jpg',
    '/explore/courses': '/banners/explore-courses.jpg',
    '/explore/institutions': '/banners/institutions.jpg',
    '/programs': '/banners/programs.jpg',
    '/programs/community-college': '/banners/community-college.jpg',
    '/programs/institutional-schemes': '/banners/institutional-schemes.jpg',
    '/programs/skill-development': '/banners/skill-development.jpg',
    '/programs/staff-schemes': '/banners/staff-schemes.jpg',
    '/programs/student-schemes': '/banners/student-schemes.jpg',
    '/programs/vocational-initiatives': '/banners/vocational-initiatives.jpg',
    '/registration': '/banners/registration.jpg',
    '/registration/internship': '/banners/internship.jpg',
    '/registration/offline': '/banners/offline-registration.jpg',
    '/registration/online': '/banners/online-registration.jpg',
    '/resources': '/banners/resources.jpg',
    '/resources/login': '/banners/resource-login.jpg',
    '/resources/question-bank': '/banners/question-bank.jpg',
    '/resources/study-materials': '/banners/study-materials.jpg',
    '/resources/syllabus': '/banners/syllabus.jpg',
    '/services': '/banners/services.jpg',
    '/services/career-placement': '/banners/placement.jpg',
    '/services/certificate-organization': '/banners/certificates.jpg',
    '/services/courses': '/banners/courses-services.jpg',
    '/services/government-project': '/banners/government-projects.jpg',
    '/verify': '/banners/verification.jpg',
    '/verify/cert-verification': '/banners/certificate-verification.jpg',
    '/verify/marksheet': '/banners/marksheet.jpg',
    '/verify/model-certs': '/banners/model-certificates.jpg',
    '/verify/verify-doc': '/banners/document-verification.jpg',
    '/login': '/banners/login.jpg',
    '/register': '/banners/register.jpg',
    '/admin/dashboard': '/banners/admin.jpg',
    '/admin/categories': '/banners/categories.jpg',
    '/admin/users': '/banners/users.jpg',
    '/student/dashboard': '/banners/student.jpg',
    '/student/applications': '/banners/student-applications.jpg',
    '/student/settings': '/banners/student-settings.jpg',
    '/institution/dashboard': '/banners/institution.jpg',
    '/institution/applications': '/banners/admissions.jpg',
    '/institution/courses': '/banners/courses-services.jpg',
    '/institution/profile': '/banners/office.jpg',
};

const fallbackImages: Record<string, string> = {
    about: '/banners/about.jpg',
    committees: '/banners/committees.jpg',
    contact: '/banners/contact.jpg',
    course: '/banners/course.jpg',
    examination: '/banners/exams.jpg',
    explore: '/banners/explore-courses.jpg',
    programs: '/banners/programs.jpg',
    registration: '/banners/registration.jpg',
    resources: '/banners/resources.jpg',
    services: '/banners/services.jpg',
    verify: '/banners/verification.jpg',
    admin: '/banners/admin.jpg',
    student: '/banners/student.jpg',
    institution: '/banners/institution.jpg',
};

function formatSegment(segment: string) {
    return segment
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

export default function PageBanner() {
    const pathname = usePathname() ?? '/';
    const segments = pathname.split('/').filter(Boolean);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);
    const eyebrowRef = useRef<HTMLSpanElement>(null);
    const actionsRef = useRef<HTMLDivElement>(null);
    const routeTitle = segments.length === 0 ? 'NCVSTC' : formatSegment(segments[segments.length - 1]);
    const image = pageImages[pathname]
        ?? (pathname.startsWith('/course/') ? pageImages['/course'] : undefined)
        ?? fallbackImages[segments[0]]
        ?? '/banners/about.jpg';

    useEffect(() => {
        if (segments.length === 0) {
            return;
        }

        const heading = Array.from(document.querySelectorAll('main h1'))
            .find((node) => !node.closest('.page-banner'));
        if (!heading) {
            return;
        }

        const sourceSection = heading.closest('section');
        const subtitle = sourceSection?.querySelector('p');
        const headingSiblings = heading.parentElement
            ? Array.from(heading.parentElement.children).slice(
                0,
                Array.from(heading.parentElement.children).indexOf(heading),
            )
            : [];
        const headingEyebrow = headingSiblings
            .map((node) => node.textContent?.replace(/\s+/g, ' ').trim())
            .filter((text): text is string => Boolean(text) && text.length < 90)
            .join(' · ');
        const fallbackEyebrow = sourceSection
            ? Array.from(sourceSection.querySelectorAll('span'))
                .find((node) => !node.closest('h1') && node.textContent?.trim() && node.textContent.trim().length < 90)
                ?.textContent?.replace(/\s+/g, ' ').trim()
            : '';

        if (titleRef.current) {
            titleRef.current.textContent = heading.textContent?.replace(/\s+/g, ' ').trim() || routeTitle;
        }
        if (subtitleRef.current) {
            const text = subtitle?.textContent?.replace(/\s+/g, ' ').trim() || '';
            subtitleRef.current.textContent = text;
            subtitleRef.current.hidden = !text;
        }
        if (eyebrowRef.current) {
            const text = headingEyebrow || fallbackEyebrow || '';
            eyebrowRef.current.textContent = text;
            eyebrowRef.current.hidden = !text || text.toLowerCase().startsWith('home');
        }

        if (actionsRef.current && sourceSection) {
            actionsRef.current.replaceChildren();
            Array.from(sourceSection.querySelectorAll('a[href]'))
                .filter((anchor) => {
                    const text = anchor.textContent?.replace(/\s+/g, ' ').trim().toLowerCase();
                    return !anchor.closest('nav') && text && text !== 'home';
                })
                .slice(0, 2)
                .forEach((anchor) => {
                    const link = document.createElement('a');
                    link.href = anchor.getAttribute('href') || '#';
                    link.textContent = anchor.textContent?.replace(/\s+/g, ' ').trim() || '';
                    link.className = 'page-banner__action';
                    actionsRef.current?.append(link);
                });
        }

        heading.classList.add('page-banner__source-hidden');
        subtitle?.classList.add('page-banner__source-hidden');

        const isPublicRoute = pathname.startsWith('/about')
            || pathname.startsWith('/contact')
            || pathname.startsWith('/course')
            || pathname.startsWith('/committees')
            || pathname.startsWith('/examination')
            || pathname.startsWith('/explore')
            || pathname.startsWith('/gallery')
            || pathname.startsWith('/programs')
            || pathname.startsWith('/registration')
            || pathname.startsWith('/resources')
            || pathname.startsWith('/services')
            || pathname.startsWith('/verify');
        const isBannerOnlySection = sourceSection
            && isPublicRoute
            && !sourceSection.querySelector('form, input, select, textarea');

        if (isBannerOnlySection) {
            sourceSection.classList.add('page-banner__source-hidden');
        }

        return () => {
            heading.classList.remove('page-banner__source-hidden');
            subtitle?.classList.remove('page-banner__source-hidden');
            sourceSection?.classList.remove('page-banner__source-hidden');
        };
    }, [pathname, routeTitle, segments.length]);

    if (segments.length === 0) {
        return null;
    }

    return (
        <section
            className="page-banner"
            aria-labelledby="page-banner-title"
            style={{ backgroundImage: `linear-gradient(90deg, rgba(7, 24, 43, .88) 0%, rgba(7, 24, 43, .66) 48%, rgba(7, 24, 43, .2) 100%), url("${image}")` }}
        >
            <div className="page-banner__content">
                <nav aria-label="Breadcrumb" className="page-banner__breadcrumb">
                    <Link href="/">Home</Link>
                    {segments.slice(0, -1).map((segment, index) => {
                        const href = `/${segments.slice(0, index + 1).join('/')}`;
                        return (
                            <span className="page-banner__crumb" key={href}>
                                <ChevronRight aria-hidden="true" size={15} />
                                <Link href={href}>{formatSegment(segment)}</Link>
                            </span>
                        );
                    })}
                </nav>
                <span className="page-banner__eyebrow" ref={eyebrowRef} hidden />
                <h1 id="page-banner-title" ref={titleRef}>{routeTitle}</h1>
                <p className="page-banner__subtitle" ref={subtitleRef} hidden />
                <div className="page-banner__actions" ref={actionsRef} />
                <span className="page-banner__accent" aria-hidden="true" />
            </div>
            <div className="page-banner__visual" aria-hidden="true">
                <div className="page-banner__visual-ring" />
                <div className="page-banner__visual-seal">
                    <strong>NCVSTC</strong>
                    <span>Certified Education</span>
                </div>
            </div>
        </section>
    );
}
