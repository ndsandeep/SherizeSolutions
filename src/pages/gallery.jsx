import { useEffect, useState } from "react";
import { PageShell, CTASection } from "@/components/layout/PageShell";
import { GalleryHero } from "@/components/sections/GalleryHero";
import { GalleryClientEngagements } from "@/components/sections/GalleryClientEngagements";
import { GalleryTeam } from "@/components/sections/GalleryTeam";
import { GalleryCelebrations } from "@/components/sections/GalleryCelebrations";
import { GalleryWelcomeKits } from "@/components/sections/GalleryWelcomeKits";
import { GalleryLeadership } from "@/components/sections/GalleryLeadership";
import { GalleryTalentedTeam } from "@/components/sections/GalleryTalentedTeam";
import { GalleryTeamOutings } from "@/components/sections/GalleryTeamOutings";
import { GalleryDynamicSection } from "@/components/sections/GalleryDynamicSection";
import { BackButton } from "@/components/layout/BackButton";
import { dataService } from "@/admin_services/dataService";
import { Instagram } from "lucide-react";

export default function GalleryPage() {
  const [instagramUrl, setInstagramUrl] = useState(
    () => dataService.getSocial()?.instagram || "https://www.instagram.com/sherize.solutions",
  );

  useEffect(() => {
    const load = () => {
      const url = dataService.getSocial()?.instagram;
      if (url) setInstagramUrl(url);
    };
    load();
    window.addEventListener("sherize_data_updated", load);
    return () => window.removeEventListener("sherize_data_updated", load);
  }, []);

  return (
    <PageShell>
      <BackButton />

      <GalleryHero targetId="client-engagements" />

      <GalleryClientEngagements id="client-engagements" />

      <GalleryTeam id="meet-our-people" />

      <GalleryCelebrations id="celebrations" />

      <GalleryWelcomeKits id="welcome-kits" />

      <GalleryLeadership id="leadership" />

      <GalleryTalentedTeam id="talented-team" />

      <GalleryTeamOutings id="team-outings" />

      <GalleryDynamicSection id="latest-gallery" />

      <CTASection
        eyebrow="Follow the journey"
        title="Stay"
        highlight="Connected"
        text="Join our community on Instagram for daily updates, behind-the-scenes content, and inspiration from the Sherize team."
        actions={
          <a
            href={instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-medium btn-glow shine"
          >
            <Instagram className="h-4 w-4" /> Follow @sherize.solutions
          </a>
        }
      />
    </PageShell>
  );
}



