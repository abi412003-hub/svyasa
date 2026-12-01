import banner from "@/assets/news-events-banner.webp";
import bannerSmall from "@/assets/news-events-banner-960.webp";
import { useT, useTx } from "@/i18n/LanguageProvider";

/**
 * Full-width News & Events banner. The photo is fitted across the width (like the original
 * artwork), and the title is real text in the artwork's position and style, so it translates.
 */
const NewsEventsHero = () => {
  const t = useT();
  const tx = useTx();
  return (
    <section className="relative w-full overflow-hidden bg-[#3b3fc4]">
      <img
        src={banner}
        srcSet={`${bannerSmall} 960w, ${banner} 1920w`}
        sizes="100vw"
        alt=""
        aria-hidden
        width={1920}
        height={650}
        decoding="async"
        {...({ fetchpriority: "high" } as Record<string, string>)}
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      {/* Keeps the 1920×650 shape on wide screens; a little taller on phones so the title has room */}
      <div className="relative flex min-h-[200px] items-center aspect-[1920/650] max-h-[520px] w-full sm:min-h-[240px]">
        <div className="w-full pl-[11.8%] pr-6">
          <h1
            className="font-sans text-[clamp(1.75rem,4.6vw,5.4rem)] font-bold uppercase leading-none tracking-[0.01em] text-white"
            style={{ fontFamily: "'Roboto', 'Noto Sans Kannada', 'Noto Sans Devanagari', 'Poppins', system-ui, sans-serif", textShadow: "0 2px 18px rgba(20,20,80,0.35)" }}
          >
            {tx("news.title")}
          </h1>
        </div>
      </div>
    </section>
  );
};

export default NewsEventsHero;
