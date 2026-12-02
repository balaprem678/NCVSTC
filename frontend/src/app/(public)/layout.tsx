import TopBar from './components/TopBar';
import Navbar from '../../components/Navbar';
import HomeFooter from './components/HomeFooter';
import PageBanner from './components/PageBanner';
import ScrollRevealObserver from './components/ScrollRevealObserver';

export default function PublicLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen flex flex-col font-sans">
            <ScrollRevealObserver />
            <TopBar />
            <Navbar />
            <PageBanner />
            <main className="flex-1">
                {children}
            </main>
            <HomeFooter />
        </div>
    );
}
