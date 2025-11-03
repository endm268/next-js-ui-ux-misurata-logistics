import Hero from "@/components/sections/hero";
import { Footer } from "@/components/layout/footer";
import Services from "@/components/sections/services";
import HowItWorks from "@/components/sections/how-it-works";
import Quote from "@/components/sections/quote";
import FAQ from "@/components/sections/faq";
import Header from "@/components/layout/header";
import MapSection from "@/components/sections/map-section";
import WhatsAppSection from "@/components/sections/whatsapp-section";
import CustomerReviews from "@/components/sections/customer-reviews";
// import Network from "@/components/sections/network";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="container mx-auto px-4">
        <Hero />
        <Services />
        <HowItWorks />
        <CustomerReviews />
        <MapSection />
        <Quote />
        <FAQ />
      </main>
      <WhatsAppSection />
      <Footer />
    </div>
  );
}
