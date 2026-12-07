import { motion } from "framer-motion";
import { musicPlaylists } from "../data/portfolio";

// Apple Music's official embed widget lives on embed.music.apple.com.
// Public playlist links use music.apple.com, so swap the host.
function toEmbedUrl(url: string): string {
  return url.replace("https://music.apple.com", "https://embed.music.apple.com");
}

export default function Playlists() {
  if (!musicPlaylists.length) return null;

  return (
    <section
      id="playlists"
      className="bg-[#f5f5f7] border-t border-[#e0e0e0] px-6 py-20 md:px-12 md:py-24"
      aria-label="Apple Music playlists"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 max-w-2xl space-y-2 md:mb-12">
          <p className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#7a7a7a]">
            Listening
          </p>
          <h2 className="text-[32px] md:text-[40px] font-semibold tracking-[-0.28px] leading-[1.1] text-[#1d1d1f]">
            On rotation.
          </h2>
          <p className="text-[17px] leading-[1.47] tracking-[-0.224px] text-[#7a7a7a]">
            A couple of playlists I keep coming back to on Apple Music.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {musicPlaylists.map((playlist) => (
            <motion.div
              key={playlist.appleMusicUrl}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25 }}
              viewport={{ once: true }}
            >
              <iframe
                title={`${playlist.title} on Apple Music`}
                src={toEmbedUrl(playlist.appleMusicUrl)}
                loading="lazy"
                allow="autoplay *; encrypted-media *; clipboard-write"
                sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
                className="h-[450px] w-full rounded-[18px] border border-[#e0e0e0] bg-[#ffffff]"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
