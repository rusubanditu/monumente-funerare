"use client";

import { useState } from "react";
import { DirectionsIcon, MapPinIcon } from "@/components/ui/icons";
import { Photo } from "@/components/ui/photo";
import type { PhotoSource } from "@/lib/media";
import { directionsUrl, mapEmbedUrl, site } from "@/lib/site";

/**
 * Google Maps only on request: until "Afișați harta" is pressed, nothing is
 * loaded from Google (faster page, no third-party cookies). Meanwhile the
 * showroom façade shows what to look for on arrival.
 */
export function MapFacade({ photo, alt }: { photo: PhotoSource; alt: string }) {
  const [on, setOn] = useState(false);

  return (
    <div className="frame relative aspect-[4/3] w-full shadow-[0_30px_60px_-34px_rgb(0_0_0/0.9)] sm:aspect-[16/11]">
      {on ? (
        <iframe
          src={mapEmbedUrl}
          title={`Harta: ${site.name}, ${site.address.street}, ${site.address.locality}`}
          className="absolute inset-0 size-full border-0"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      ) : (
        <>
          <Photo src={photo} alt={alt} sizes="(min-width: 1024px) 40vw, 92vw" />
          <div className="absolute inset-0 z-[2] bg-gradient-to-t from-black/85 via-black/35 to-black/5" />
          <div className="absolute inset-x-0 bottom-0 z-[3] flex flex-col items-start gap-3 p-5 text-on-dark sm:p-7">
            <p className="flex items-start gap-2.5 text-[1.05rem] leading-snug">
              <MapPinIcon className="mt-0.5 size-5 shrink-0 text-gold-2" />
              <span>
                <strong className="font-bold">{site.address.street}</strong>, {site.address.postalCode} {site.address.locality}
                <span className="block text-on-dark-2">lângă Baia Mare · vă rugăm să sunați înainte să veniți</span>
              </span>
            </p>
            <div className="flex flex-wrap gap-2">
              <button type="button" className="btn btn-gold !min-h-12" onClick={() => setOn(true)}>
                <MapPinIcon />
                <span>Afișați harta</span>
              </button>
              <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="btn btn-outline-dark !min-h-12">
                <DirectionsIcon />
                <span>Indicații rutiere</span>
              </a>
            </div>
            <p className="text-[0.85rem] text-on-dark-muted">Harta se încarcă de la Google doar dacă o afișați.</p>
          </div>
        </>
      )}
    </div>
  );
}
