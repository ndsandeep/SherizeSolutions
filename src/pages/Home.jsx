import { lazy, Suspense } from "react";
import { CinematicHero } from "@/components/sections/Hero/CinematicHero";
import "@/components/three/CinematicCorridor.css";
import { WaveDivider } from "@/components/shared/WaveDivider";

const CinematicCorridor = lazy(() => import("@/components/three/CinematicCorridor"));
import { HomeEmpowerment } from "@/components/sections/HomeEmpowerment";
import { WhoWeAre } from "@/components/sections/WhoWeAre";
import { HomeWhyChoose } from "@/components/sections/HomeWhyChoose";
import { HomeFAQ } from "@/components/sections/HomeFAQ";
import { CoreCapabilitiesCards } from "@/components/sections/CoreCapabilitiesCards";
import { OrbCTA } from "@/components/shared/OrbCTA";
import { ServiceMarquee } from "@/components/sections/ServiceMarquee";
import { PageShell } from "@/components/layout/PageShell";

function SectionDivider() {
  return <WaveDivider />;
}

export default function Index() {
  return (
    <>
      <Suspense fallback={<div className="corridor-motion-fallback"><CinematicHero /></div>}>
        <CinematicCorridor>
          <CinematicHero />
        </CinematicCorridor>
      </Suspense>
      <PageShell>
        <ServiceMarquee />
        <SectionDivider />
        <WhoWeAre />
        <SectionDivider />
        <CoreCapabilitiesCards />
        <SectionDivider />
        <HomeEmpowerment />
        <SectionDivider />
        <HomeWhyChoose />
        <SectionDivider />
        <HomeFAQ />
        <OrbCTA />
      </PageShell>
    </>
  );
}
