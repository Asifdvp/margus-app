import Image from "next/image";

const brands = [
  { src: "/images/brand-logo-1.png", alt: "Brand 1", w: 52, h: 52 },
  { src: "/images/brand-logo-2.png", alt: "Brand 2", w: 86, h: 32 },
  { src: "/images/brand-logo-3.png", alt: "Brand 3", w: 52, h: 52 },
  { src: "/images/brand-logo-4.png", alt: "Brand 4", w: 78, h: 32 },
  { src: "/images/brand-logo-1.png", alt: "Brand 5", w: 52, h: 52 },
  { src: "/images/brand-logo-2.png", alt: "Brand 6", w: 86, h: 32 },
];

export default function BrandsSection() {
  return (
    /* Positioned at y:660, full width 1440, padding 24px 0 24px 80px, row gap:20px */
    <div
      className="w-full bg-white flex flex-row"
      style={{ padding: "24px 0px 24px 80px", gap: 20 }}
    >
      {/* Left text block — width 476, column gap:16px, white bg */}
      <div
        className="flex flex-col bg-white"
        style={{ width: 476, gap: 16, flexShrink: 0 }}
      >
        <h3
          style={{
            fontFamily: "var(--font-work-sans), 'Work Sans', sans-serif",
            fontWeight: 700,
            fontSize: 32,
            lineHeight: "40px",
            color: "#141414",
            margin: 0,
          }}
        >
          Brands we Service
        </h3>
        <p
          style={{
            fontFamily: "var(--font-manrope), Manrope, sans-serif",
            fontWeight: 400,
            fontSize: 18,
            lineHeight: "28px",
            color: "#141414",
            margin: 0,
          }}
        >
          We specialize in fast, reliable, and affordable refrigerator and
          freezer services to keep your kitchen running smoothly.
        </p>
      </div>

      {/* Brand logos — two rows of scrolling logos */}
      <div className="flex flex-col overflow-hidden" style={{ gap: 16, flex: 1 }}>
        {/* Row 1 */}
        <div className="flex flex-row" style={{ gap: 16 }}>
          {brands.map((brand, i) => (
            <div
              key={i}
              className="bg-[#F6F6F6] flex items-center justify-center flex-shrink-0"
              style={{ width: 120, height: 64, borderRadius: 13 }}
            >
              <Image
                src={brand.src}
                alt={brand.alt}
                width={brand.w}
                height={brand.h}
                style={{ width: brand.w, height: brand.h, objectFit: "contain" }}
              />
            </div>
          ))}
        </div>
        {/* Row 2 */}
        <div className="flex flex-row" style={{ gap: 16 }}>
          {brands.map((brand, i) => (
            <div
              key={i}
              className="bg-[#F6F6F6] flex items-center justify-center flex-shrink-0"
              style={{ width: 120, height: 64, borderRadius: 13 }}
            >
              <Image
                src={brand.src}
                alt={brand.alt}
                width={brand.w}
                height={brand.h}
                style={{ width: brand.w, height: brand.h, objectFit: "contain" }}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
