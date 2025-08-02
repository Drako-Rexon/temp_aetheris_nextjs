import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import Testimonials from '@/components/sections/testimonials';
import Portfolio from '@/components/sections/portfolio';
import Contact from '@/components/sections/contact';
import { Separator } from '@/components/ui/separator';
import WebDevelopmentSection from '@/components/sections/services/web-development';
import UiUxDesignSection from '@/components/sections/services/ui-ux-design';
import BrandStrategySection from '@/components/sections/services/brand-strategy';
import AgileConsultingSection from '@/components/sections/services/agile-consulting';
import AppDevelopmentSection from '@/components/sections/services/app-development';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <section id="portfolio" className="py-16 sm:py-20">
          <Portfolio />
        </section>
        <div className="container mx-auto max-w-5xl px-4">
           <Separator />
        </div>
        <WebDevelopmentSection />
        <AppDevelopmentSection />
        <UiUxDesignSection />
        <BrandStrategySection />
        <AgileConsultingSection />
        <div className="container mx-auto max-w-5xl px-4">
           <Separator />
        </div>
        <section id="testimonials" className="py-16 sm:py-20">
          <Testimonials />
        </section>
        <div className="container mx-auto max-w-5xl px-4">
           <Separator />
        </div>
        <section id="contact" className="py-16 sm:py-20">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
}
