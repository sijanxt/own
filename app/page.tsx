import Hero from "@/components/home/hero";
import MotionShell from "@/components/home/motion-shell";
import Services from "@/components/home/services";
import Footer from "@/components/layout/footer";
import Navbar from "@/components/layout/navbar";

export default function Home() {
  return (
    <MotionShell>
      <Navbar />
      <main>
        <Hero />
        <Services />
      </main>
      <Footer />
    </MotionShell>
  );
}
