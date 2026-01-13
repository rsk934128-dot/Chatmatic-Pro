import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { Features } from '@/components/landing/features';
import { CapabilityMap } from '@/components/landing/capability-map';
import { Testimonial } from '@/components/landing/testimonial';
import { Pricing } from '@/components/landing/pricing';
import { SmartReplyDemo } from '@/components/landing/smart-reply-demo';
import { Faq } from '@/components/landing/faq';
import { Contact } from '@/components/landing/contact';
import { Footer } from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <Hero />
        <Features />
        <CapabilityMap />
        <Testimonial />
        <Pricing />
        <SmartReplyDemo />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
