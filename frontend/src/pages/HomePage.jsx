import Navbar from '../components/home/Navbar';
import Hero from '../components/home/Hero';
import Stats from '../components/home/Stats';
import Features from '../components/home/Features';
import About from '../components/home/About';
import Pricing from '../components/home/Pricing';
import Testimonials from '../components/home/Testimonials';
import Team from '../components/home/Team';
import CTA from '../components/home/CTA';
import Footer from '../components/home/Footer';

const HomePage = () => {
    return (
        <div className="min-h-screen bg-[#0a0f1e] overflow-x-hidden">
            <Navbar />
            <main>
                <Hero />
                <Stats />
                <Features />
                <About />
                <Pricing />
                <Testimonials />
                <Team />
                <CTA />
            </main>
            <Footer />
        </div>
    );
};

export default HomePage;
