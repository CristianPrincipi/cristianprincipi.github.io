import { MotionConfig } from "motion/react";
import { useCallback, useState } from "react";
import ScrollIndex from "@/components/kokonutui/scroll-index";
import { Intro, Nav } from "@/components/site/Chrome";
import { Hero } from "@/components/site/Hero";
import { Mission, Wordmark } from "@/components/site/Mission";
import { Activity, Contact, Footer, Services, Story } from "@/components/site/Rest";
import { Systems } from "@/components/site/Systems";
import { LangProvider } from "@/lib/lang";

export default function App() {
  const [ready, setReady] = useState(false);
  const open = useCallback(() => setReady(true), []);
  return (
    <LangProvider>
      <MotionConfig reducedMotion="user">
        <Intro onOpen={open} />
        <Nav />
        <main>
          <Hero ready={ready} />
          {/* Indice laterale (Kokonut Scroll Index): un segno per ogni sezione, visibile da 1280 px */}
          <ScrollIndex scroller="window" selector="[data-index]" className="site-index">
            <Mission />
            <Wordmark />
            <Systems />
            <Activity />
            <Story />
            <Services />
            <Contact />
          </ScrollIndex>
        </main>
        <Footer />
      </MotionConfig>
    </LangProvider>
  );
}
