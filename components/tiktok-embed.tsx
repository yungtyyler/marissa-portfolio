"use client";

const TikTokEmbed = () => {
  return (
    <div className="relative w-full aspect-9/16 max-h-112.5 rounded-2xl overflow-hidden bg-neutral-950 border border-neutral-800">
      <iframe
        src="https://www.tiktok.com/player/v1/7716639630317145375"
        className="absolute inset-0 w-full h-full border-0"
        title="Someone give her a raise lmao 💀 @Jonas Brothers #seattle #cakebytheocean #fyppp @joejonas"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; fullscreen; gyroscope; picture-in-picture; web-share"
        sandbox="allow-clicks allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts allow-top-navigation-by-user-activation"
        referrerPolicy="no-referrer-when-downgrade"
        loading="lazy"
        allowFullScreen
      />
    </div>
  );
};

export default TikTokEmbed;
