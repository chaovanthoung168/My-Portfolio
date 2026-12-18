import About from "@/components/about";
import Contect from "@/components/contect";
import Footer from "@/components/footer";
import Hero from "@/components/hero";
import Navigation from "@/components/navigation";
import Projects from "@/components/projects";
import Skills from "@/components/skills";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ v?: string }>;
}) {
  const { v } = await searchParams;

  return (
    <>
      <Navigation />
      <Hero background={v === "1" ? "orbit" : "type"} />
      <About />
      <Skills />
      <Projects />
      <Contect />
      <Footer />
    </>
  );
}
