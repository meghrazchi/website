import Image from "next/image";
import { versioned } from "@/lib/asset-version";

type BrandLogoProps = {
  size?: number;
  className?: string;
  alt?: string;
  eager?: boolean;
};

export function BrandLogo({
  size = 32,
  className = "size-7 md:size-8",
  alt = "",
  eager = false,
}: BrandLogoProps) {
  const sharedClassName = `${className} shrink-0 rounded-md object-cover`;
  const loading = eager ? "eager" : "lazy";

  return (
    <>
      <Image
        src={versioned("/brand/logo-light.webp")}
        alt={alt}
        width={size}
        height={size}
        loading={loading}
        aria-hidden={alt === "" ? true : undefined}
        className={`${sharedClassName} border border-border/60 dark:hidden`}
      />
      <Image
        src={versioned("/brand/logo-dark.webp")}
        alt={alt}
        width={size}
        height={size}
        loading={loading}
        aria-hidden={alt === "" ? true : undefined}
        className={`${sharedClassName} hidden dark:block`}
      />
    </>
  );
}
