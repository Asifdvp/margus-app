import Image from "next/image";
import Link from "next/link";

export default function HeroSection() {
  return (
    /* First Screen: total height 820px */
    <div className="relative w-full overflow-hidden" style={{ height: 820 }}>

      {/* Gradient background — covers top 660px */}
      <div
        className="absolute left-0 right-0 top-0"
        style={{
          height: 660,
          background: "linear-gradient(135deg, #F8F7FF 0%, #E2F4FB 100%)",
        }}
      />

      {/* Blue decorative circle — x:484, y:208, 146×146 */}
      <div
        className="absolute rounded-full"
        style={{
          left: 484,
          top: 208,
          width: 146,
          height: 146,
          background: "#5723FF",
          opacity: 0.12,
        }}
      />

      {/* Hero image — x:816, y:89, 570×570 */}
      <div
        className="absolute"
        style={{ left: 816, top: 89, width: 571, height: 571 }}
      >
        <Image
          src="/images/hero-electrician.png"
          alt="Appliance repair technician"
          fill
          className="object-cover object-top"
          priority
          sizes="571px"
        />
      </div>

      {/* Badge: "Satisfied Clients" — x:821, y:306, teal */}
      <FloatingBadge
        text="Satisfied Clients"
        color="#00C2A8"
        style={{ left: 821, top: 306 }}
      />

      {/* Badge: "Same or next Day Appointments" — x:1123, y:420, yellow */}
      <FloatingBadge
        text="Same or next Day Appointments"
        color="#FFBF3D"
        style={{ left: 1123, top: 420 }}
      />

      {/* Badge: "Affordable prices" — x:843, y:535, orange */}
      <FloatingBadge
        text="Affordable prices"
        color="#FF7549"
        style={{ left: 843, top: 535 }}
      />

      {/* Left text block — x:80, y:151, width:752, column gap:48px */}
      <div
        className="absolute flex flex-col"
        style={{ left: 80, top: 151, width: 752, gap: 48 }}
      >
        {/* Heading + body — column, gap:32px */}
        <div className="flex flex-col" style={{ gap: 32 }}>
          <h1
            style={{
              fontFamily: "var(--font-work-sans), 'Work Sans', sans-serif",
              fontWeight: 700,
              fontSize: 72,
              lineHeight: "82px",
              color: "#141414",
              margin: 0,
            }}
          >
            Your Home Deserves the Best in Appliance Care.
          </h1>
          <p
            style={{
              fontFamily: "var(--font-manrope), Manrope, sans-serif",
              fontWeight: 400,
              fontSize: 18,
              lineHeight: "28px",
              color: "#535756",
              margin: 0,
              maxWidth: 600,
            }}
          >
            Appliance breakdowns can significantly disrupt your daily life. At
            Margus Appliance, we understand how inconvenient this can be.
            That&apos;s why we take pride in providing speedy and reliable
            appliance repairs at a fair price.
          </p>
        </div>

        {/* CTA button — padding 12px 24px, bg #5723FF, border-radius 12px, gap 4px */}
        <Link
          href="/contact"
          className="inline-flex items-center text-white hover:opacity-90 transition-opacity"
          style={{
            background: "#5723FF",
            borderRadius: 12,
            padding: "12px 24px",
            gap: 4,
            fontFamily: "var(--font-manrope), Manrope, sans-serif",
            fontWeight: 600,
            fontSize: 18,
            lineHeight: "28px",
            width: "fit-content",
            textDecoration: "none",
          }}
        >
          Get Instant Quotes
          <ArrowIcon />
        </Link>

        {/* Rating row */}
        <div className="flex items-center" style={{ gap: 16 }}>
          {/* Avatars — overlap gap: -10px */}
          <div className="flex items-center" style={{ gap: -10 }}>
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-full overflow-hidden border-2 border-white"
                style={{ width: 40, height: 40, marginLeft: i > 1 ? -10 : 0 }}
              >
                <Image
                  src={`/images/avatar-${i}.png`}
                  alt={`Customer ${i}`}
                  width={40}
                  height={40}
                  className="object-cover w-full h-full"
                />
              </div>
            ))}
          </div>
          {/* Stars + label */}
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-0.5">
              {[1, 2, 3, 4].map((i) => (
                <StarFull key={i} />
              ))}
              <StarHalf />
            </div>
            <span
              style={{
                fontFamily: "var(--font-manrope), Manrope, sans-serif",
                fontWeight: 600,
                fontSize: 16,
                lineHeight: "24px",
                color: "#757B7A",
              }}
            >
              4.5 Stars
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FloatingBadge({
  text,
  color,
  style,
}: {
  text: string;
  color: string;
  style: React.CSSProperties;
}) {
  return (
    <div
      className="absolute flex items-center rounded-lg text-white shadow-lg"
      style={{
        ...style,
        background: color,
        padding: 10,
        gap: 10,
        fontFamily: "var(--font-manrope), Manrope, sans-serif",
        fontWeight: 600,
        fontSize: 18,
        lineHeight: "28px",
        borderRadius: 8,
        whiteSpace: "nowrap",
        zIndex: 10,
      }}
    >
      {text}
    </div>
  );
}

function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M17 7H7M17 7v10" />
    </svg>
  );
}

function StarFull() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFBF3D">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

function StarHalf() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="halfStar">
          <stop offset="50%" stopColor="#FFBF3D" />
          <stop offset="50%" stopColor="#CCCCCC" />
        </linearGradient>
      </defs>
      <path fill="url(#halfStar)" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}
