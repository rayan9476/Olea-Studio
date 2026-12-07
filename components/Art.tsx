import Image from "next/image";
import { IMAGES } from "@/lib/data";

export function Defs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
      <defs>
        <symbol id="mark" viewBox="0 0 32 32"><circle cx="16" cy="16" r="15" fill="#3C442B" /><path d="M16 6c6 4 6 16 0 20-6-4-6-16 0-20z" fill="none" stroke="#C9CEB6" strokeWidth="1.6" /></symbol>
        <symbol id="art" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice"><circle cx="70" cy="30" r="18" fill="#fff" opacity=".28" /><rect x="12" y="52" width="46" height="60" rx="3" fill="#fff" opacity=".18" /><path d="M0 80Q30 60 60 78T100 70V100H0Z" fill="#3C442B" opacity=".28" /></symbol>
        <symbol id="ar" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" /></symbol>
      </defs>
    </svg>
  );
}

export const Arrow = ({ s = 22 }: { s?: number }) => (
  <svg
    className="ar"
    width={s}
    height={s}
    style={{ width: `${s / 16}rem`, height: `${s / 16}rem` }}
    aria-hidden
  >
    <use href="#ar" />
  </svg>
);

const DEFAULT_SIZES =
  "(max-width: 767px) 100vw, (max-width: 1439px) 50vw, 45vw";

function getSlotSizes(slot: number): string {
  if (slot <= 2) return "(max-width: 767px) 33vw, (max-width: 1439px) 18vw, 18vw";
  if (slot === 9) return "(max-width: 767px) 100vw, (max-width: 1023px) 100vw, 55vw";
  if (slot === 6) return "(max-width: 767px) 84vw, 42vw";
  if (slot === 7) return "(max-width: 767px) 52vw, 24vw";
  if (slot === 8) return "(max-width: 767px) 100vw, 35vw";
  if (slot >= 12) return "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw";
  return DEFAULT_SIZES;
}

/** Agency photo or fallback placeholder art for an image slot. Render inside a `.ph` div. */
export function Art({ slot, alt = "", sizes }: { slot: number; alt?: string; sizes?: string }) {
  const src = IMAGES[slot];
  if (!src) {
    return <svg aria-hidden><use href="#art" /></svg>;
  }
  const isHero = slot <= 2;
  return (
    <Image
      src={src}
      alt={alt}
      fill
      priority={isHero}
      sizes={sizes ?? getSlotSizes(slot)}
      style={{ objectFit: "cover" }}
      className="agency-img"
    />
  );
}
