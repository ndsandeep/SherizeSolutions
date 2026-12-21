import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Expand, X } from "lucide-react";
import { dataService } from "@/admin_services/dataService";
import { Reveal } from "@/components/shared/Reveal";
import { KineticHeading } from "@/components/shared/KineticHeading";

export function GalleryDynamicSection({ id = "latest-gallery" }) {
  const [items, setItems] = useState(() => dataService.getGallery() || []);
  const [lightboxItem, setLightboxItem] = useState(null);

  useEffect(() => {
    const load = () => {
      const data = dataService.getGallery();
      if (Array.isArray(data)) {
        setItems(data);
      }
    };
    load();
    window.addEventListener("sherize_data_updated", load);
    return () => window.removeEventListener("sherize_data_updated", load);
  }, []);

  useEffect(() => {
    if (!lightboxItem) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setLightboxItem(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxItem]);

  const validItems = items.filter((item) => item && item.img && item.img.trim());
  if (validItems.length === 0) return null;

  return (
    <section id={id} className="relative py-20 sm:py-24 bg-[#FAF9F6] border-t border-[rgba(16,29,43,0.08)]">
      <div className="w-full max-w-[1280px] mx-auto px-4 sm:px-6">
        <Reveal className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <span className="inline-flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-[#D6A35B] font-semibold mb-3">
            <span className="h-px w-8 bg-[#D6A35B]/60" />
            Latest Moments
            <span className="h-px w-8 bg-[#D6A35B]/60" />
          </span>
          <KineticHeading
            as="h2"
            className="text-3xl sm:text-5xl font-display font-semibold tracking-tight text-[#101D2B] leading-tight"
          >
            Community &amp; <span className="text-gradient">Highlights</span>
          </KineticHeading>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {validItems.map((item, idx) => {
            const isVideo = /\.(mp4|webm|ogg)$/i.test(item.img) || item.img.startsWith("data:video/");

            return (
              <div
                key={item.id || idx}
                onClick={() => !isVideo && setLightboxItem(item)}
                className={`group relative rounded-2xl overflow-hidden border border-[rgba(16,29,43,0.1)] bg-[#101D2B] shadow-[0_18px_40px_-20px_rgba(16,29,43,0.3)] ${
                  isVideo ? "" : "cursor-pointer"
                }`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D1B28]">
                  {isVideo ? (
                    <video
                      src={item.img}
                      controls
                      playsInline
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      <img
                        src={item.img}
                        alt={item.caption || "Sherize Gallery"}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-3 right-3 h-8 w-8 rounded-full bg-black/50 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        <Expand className="w-4 h-4" />
                      </span>
                    </>
                  )}
                </div>

                {item.caption && (
                  <div className="px-5 py-4 bg-[#101D2B] text-white border-t border-white/10">
                    <p className="text-sm text-white/90 leading-relaxed">{item.caption}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {typeof document !== "undefined" &&
        lightboxItem &&
        createPortal(
          <div
            onClick={() => setLightboxItem(null)}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full rounded-2xl overflow-hidden bg-[#101D2B] border border-white/15 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxItem(null)}
                aria-label="Close image"
                className="absolute top-3 right-3 z-10 h-9 w-9 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={lightboxItem.img}
                alt={lightboxItem.caption || "Sherize Gallery"}
                className="w-full max-h-[78vh] object-contain bg-[#09131E]"
              />
              {lightboxItem.caption && (
                <div className="px-6 py-4 text-white text-sm sm:text-base border-t border-white/10">
                  {lightboxItem.caption}
                </div>
              )}
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
