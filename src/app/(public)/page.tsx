import HomeLayout from "@/components/layout/HomeLayout";
import Hero from "@/components/sections/Hero";
import Categories from "@/components/sections/Categories";
import Features from "@/components/sections/Features";
import AboutPreview from "@/components/sections/AboutPreview";
import Testimonials from "@/components/sections/Testimonials";

export default function Home() {
  return (
    <HomeLayout>
      <Hero />
      <Categories />
      <AboutPreview />
      <Features />
      <Testimonials />
    </HomeLayout>
  );
}
