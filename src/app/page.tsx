import Features from "@/components/landing/Features";
import Footer from "@/components/landing/Footer";
import Courses from "@/components/landing/Courses";
import Hero from "@/components/landing/Hero";
import HowItWorks from "@/components/landing/HowItWorks";
import LandingNavbar from "@/components/landing/LandingNavbar";
// import Pricing from "@/components/landing/Pricing";
// import Testimonials from "@/components/landing/Testimonials";

export default function HomePage() {
  return (
    <>
      <LandingNavbar />
      <main>
        <Hero />
        <Courses />
        <Features />
        <HowItWorks />
        {/* <Testimonials /> */}
        {/* <Pricing /> */}
      </main>
      <Footer />
    </>
  );
}
