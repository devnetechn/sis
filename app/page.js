import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import Programs from "@/components/Programs";
import WhyStudyHere from "@/components/WhyStudyHere";
import News from "@/components/News";
import Events from "@/components/Events";
import Faculty from "@/components/Faculty";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import ChatBot from "@/components/ChatBot";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Welcome />
      <Programs />
      <WhyStudyHere />
      <News />
      <Events />
      <Faculty />
      <Testimonials />
      <Footer />
      <ChatBot />
    </main>
  );
}
