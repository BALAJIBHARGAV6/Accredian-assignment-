import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import CredentialsStrip from "@/components/CredentialsStrip";
import Ladder from "@/components/Ladder";
import Industries from "@/components/Industries";
import Faqs from "@/components/Faqs";
import Testimonials from "@/components/Testimonials";
import LeadForm from "@/components/LeadForm";
import CtaBanner from "@/components/CtaBanner";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <CredentialsStrip />
        <Industries />
        <Ladder />
        <Faqs />
        <Testimonials />
        <LeadForm />
        <CtaBanner />
      </main>
      <Footer />
    </>
  );
}
