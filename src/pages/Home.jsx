import Hero from '../components/home/Hero';
import CategoryGrid from '../components/home/CategoryGrid';
import BestSellers from '../components/home/BestSellers';
import ChipsShowcase from '../components/home/ChipsShowcase';
import GroundnutShowcase from '../components/home/GroundnutShowcase';
import HamperShowcase from '../components/home/HamperShowcase';
import PromoBanner from '../components/home/PromoBanner';
import WhyChooseUs from '../components/home/WhyChooseUs';
import Testimonials from '../components/home/Testimonials';
import AboutPreview from '../components/home/AboutPreview';
import Newsletter from '../components/home/Newsletter';
import usePageTitle from '../hooks/usePageTitle';

export default function Home() {
  usePageTitle(null);
  return (
    <>
      <Hero />
      <CategoryGrid />
      <BestSellers />
      <ChipsShowcase />
      <GroundnutShowcase />
      <HamperShowcase />
      <PromoBanner />
      <WhyChooseUs />
      <Testimonials />
      <AboutPreview />
      <Newsletter />
    </>
  );
}
