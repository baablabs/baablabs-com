import Image from "next/image";

type LogoProps = {
  className?: string;
  height?: number;
  priority?: boolean;
};

/**
 * BaaB Labs wordmark.
 * Source PNG is black-on-white. The CSS `invert + mix-blend-mode: screen`
 * combo flips the black wordmark to white and renders the white background
 * transparent against any dark surface — keeps a single asset usable
 * everywhere without committing a second white-version PNG.
 */
export function Logo({ className = "", height = 32, priority = false }: LogoProps) {
  // Source image is roughly 442x196 (≈ 2.255:1 aspect).
  const width = Math.round(height * (442 / 196));
  return (
    <Image
      src="/baab-labs-logo.png"
      alt="BaaB Labs"
      width={width}
      height={height}
      priority={priority}
      className={`select-none ${className}`}
      style={{
        filter: "invert(1)",
        mixBlendMode: "screen",
      }}
    />
  );
}
