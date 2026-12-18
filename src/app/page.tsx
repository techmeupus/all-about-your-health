import type { Metadata } from "next";
import About from "@/components/sections/home/About";
import CtaBanner from "@/components/sections/home/CtaBanner";
import Hero from "@/components/sections/home/Hero";
import Providers from "@/components/sections/home/Providers";
import Specialties from "@/components/sections/home/Specialties";

export const metadata: Metadata = {
  title: "Podiatrist & Wound Care St. Augustine | All About Your Health",
  description:
    "Podiatrists and wound care specialists in St. Augustine, FL, treating heel pain, bunions, diabetic feet and slow-healing wounds. Call 904-823-3301 to book.",
};

export default function HomePage() {
  return (
    <main>
      <Hero />
      <About />
      <Specialties />
      <CtaBanner />
      <Providers />
    </main>
  );
}
