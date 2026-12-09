import Image from "next/image";
import { links } from "@/constants";
import ContactForm from "@/components/contact-form";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 flex flex-col items-center justify-between p-6 selection:bg-pink-500 selection:text-white">
      {/* Container */}
      <div className="w-full max-w-md flex flex-col items-center flex-1 pt-10">
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-neutral-800 mb-4 bg-neutral-900">
            <Image
              src="/marissa_profile.jpeg"
              alt="Marissa Varzeas"
              width={96}
              height={96}
              className="object-cover"
              loading="eager"
            />
          </div>
          <h1 className="text-2xl font-bold tracking-tight">Marissa Varzeas</h1>
          <p className="text-sm text-neutral-400 mt-1 max-w-xs">
            ALWAYS stop to smell the roses 😩🌹
          </p>
        </div>

        {/* Nav */}
        <div className="w-full flex flex-col gap-4 mb-10">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full py-4 px-6 rounded-2xl text-center shadow-sm transition-all duration-200 transform hover:scale-[1.02] active:scale-[0.98] ${link.accent}`}
            >
              {link.title}
            </a>
          ))}
        </div>

        {/* TikTok Embed Section */}
        <div className="w-full bg-neutral-900 border border-neutral-800 rounded-3xl p-5 mb-10">
          <div className="flex items-center justify-between mb-4">
            <span className="text-xs font-semibold tracking-wider text-pink-500 uppercase flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
              As Seen On TikTok
            </span>
            <span className="text-xs bg-neutral-800 text-neutral-300 px-2 py-1 rounded-full font-medium">
              🔥 750K+ Views
            </span>
          </div>

          <div className="relative w-full aspect-9/16 max-h-112.5 rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800">
            <div className="absolute inset-0 flex items-center justify-center text-xs text-neutral-500 p-4 text-center">
              <iframe
                height="578"
                width="325"
                src="https://www.tiktok.com/player/v1/7716639630317145375?embed_from=webapp_share&music_info=1&description=1&autoplay=1&muted=0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
                title="Someone give her a raise lmao 💀 @Jonas Brothers #seattle #cakebytheocean #fyppp @joejonas"
                loading="lazy"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <ContactForm />
      </div>
    </main>
  );
}
