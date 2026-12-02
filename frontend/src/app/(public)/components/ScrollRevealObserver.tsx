'use client';

import { useEffect } from 'react';

export default function ScrollRevealObserver() {
    useEffect(() => {
        if (!('IntersectionObserver' in window)) {
            return;
        }

        const revealTargets = new Set<Element>();
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add('is-visible');
                    observer.unobserve(entry.target);
                    revealTargets.delete(entry.target);
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -48px 0px' },
        );

        const observeTargets = (root: ParentNode) => {
            root.querySelectorAll('main > section, main > div > section, .home-reveal').forEach((element) => {
                if (revealTargets.has(element)) {
                    return;
                }

                revealTargets.add(element);
                observer.observe(element);
            });
        };

        document.documentElement.classList.add('motion-ready');
        observeTargets(document);

        const mutationObserver = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                mutation.addedNodes.forEach((node) => {
                    if (node instanceof Element) {
                        observeTargets(node);
                        if (node.matches('main > section, main > div > section, .home-reveal')) {
                            observeTargets(node.parentElement ?? node);
                        }
                    }
                });
            });
        });

        mutationObserver.observe(document.body, { childList: true, subtree: true });

        return () => {
            observer.disconnect();
            mutationObserver.disconnect();
            document.documentElement.classList.remove('motion-ready');
        };
    }, []);

    return null;
}
