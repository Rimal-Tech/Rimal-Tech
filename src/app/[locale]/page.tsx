import { Hero } from "@/components/hero/hero";
import { About } from "@/components/home/about";
import { Contribute } from "@/components/home/contribute";
import { Gallery } from "@/components/home/gallery";
import { Marquee } from "@/components/home/marquee";
import { Offerings } from "@/components/home/offerings";
import { Upcoming } from "@/components/home/upcoming";
import { SideNav } from "@/components/shell/side-nav";

export default function HomePage() {
  return (
    <>
      <SideNav />
      <main id="main">
        <Hero />
        <Marquee />
        <About />
        <Offerings />
        <Gallery />
        <Upcoming />
        <Contribute />
      </main>
    </>
  );
}
