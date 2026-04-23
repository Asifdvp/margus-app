import Image from "next/image";
import Link from "next/link";

const cities = [
  "Cleveland",
  "Parma",
  "Strongsville",
  "Westlake",
  "Brunswick",
  "Medina",
  "Seven Hills",
  "North Olmsted",
];

export default function ServiceAreaSection() {
  return (
    /* Same U1CF5R wrapper as Services: column, gap:48px, width:1280, centered */
    <div className="w-full bg-white flex justify-center" style={{ padding: "80px 0" }}>
      <div className="flex flex-col" style={{ width: 1280, gap: 48 }}>

        {/* SUNV92: row, gap:10px */}
        <div className="flex flex-row" style={{ gap: 10 }}>

          {/* TT31CF: left content — column, justifyContent:center, alignItems:flex-end, gap:16px */}
          <div
            className="flex flex-col"
            style={{ flex: 1, justifyContent: "center", alignItems: "flex-end", gap: 16 }}
          >
            {/* Y0HS8J: H2 + body text in a ROW, gap:32px */}
            <div className="flex flex-row items-center w-full" style={{ gap: 32 }}>
              <h2
                style={{
                  fontFamily: "var(--font-work-sans), 'Work Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 56,
                  lineHeight: "66px",
                  color: "#141414",
                  margin: 0,
                  flexShrink: 0,
                  maxWidth: 320,
                }}
              >
                Appliance Repair Service Area
              </h2>
              <p
                style={{
                  fontFamily: "var(--font-manrope), Manrope, sans-serif",
                  fontWeight: 400,
                  fontSize: 18,
                  lineHeight: "28px",
                  color: "#535756",
                  margin: 0,
                  flex: 1,
                }}
              >
                We serve Parma, Cleveland, and surrounding cities, providing fast
                and reliable repair for refrigerators, washers, dryers, and other
                household appliances, helping keep your home running smoothly
                without interruptions.
              </p>
            </div>

            {/* Learn More button — padding:16px 36px, bg:#5723FF, radius:12px */}
            <Link
              href="/services"
              className="inline-flex items-center text-white hover:opacity-90 transition-opacity"
              style={{
                background: "#5723FF",
                borderRadius: 12,
                padding: "16px 36px",
                gap: 4,
                fontFamily: "var(--font-manrope), Manrope, sans-serif",
                fontWeight: 600,
                fontSize: 18,
                lineHeight: "28px",
                textDecoration: "none",
              }}
            >
              Learn More
              <ArrowIcon />
            </Link>
          </div>

          {/* P8ANVV: right side — row, gap:24px, fill */}
          <div className="flex flex-row" style={{ flex: 1, gap: 24 }}>

            {/* XFQAPF: city cards grid — row, wrap, gap:24px, width:628 */}
            <div className="flex flex-col" style={{ gap: 24 }}>
              {/* City cards — 2 columns, wrap */}
              <div
                className="flex flex-row flex-wrap"
                style={{ width: 628, gap: 24 }}
              >
                {cities.map((city) => (
                  <CityCard key={city} name={city} />
                ))}
              </div>

              {/* 0GYAQJ: Map container — 628×456, bg:#32313B, radius:24px */}
              <div
                className="relative overflow-hidden"
                style={{
                  width: 628,
                  height: 456,
                  borderRadius: 24,
                  background: "#32313B",
                }}
              >
                <Image
                  src="/images/service-area-map.png"
                  alt="Service area map"
                  width={800}
                  height={600}
                  style={{
                    position: "absolute",
                    left: 0,
                    top: -72,
                    width: 800,
                    height: 600,
                    objectFit: "cover",
                  }}
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

/* NO6HCA: row, alignItems:center, gap:16px, padding:24px, width:302, radius:12px, bg:#F6F6F6 */
function CityCard({ name }: { name: string }) {
  return (
    <div
      className="flex flex-row items-center bg-[#F6F6F6]"
      style={{ width: 302, borderRadius: 12, padding: 24, gap: 16 }}
    >
      {/* Location icon: 48×48, Blue */}
      <div style={{ width: 48, height: 48, color: "#5723FF", flexShrink: 0 }}>
        <LocationIcon />
      </div>
      <span
        style={{
          fontFamily: "var(--font-work-sans), 'Work Sans', sans-serif",
          fontWeight: 700,
          fontSize: 24,
          lineHeight: "30px",
          color: "#141414",
        }}
      >
        {name}
      </span>
    </div>
  );
}

function LocationIcon() {
  return (
    <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
      <path d="M24 4C16.268 4 10 10.268 10 18C10 28.5 24 44 24 44C24 44 38 28.5 38 18C38 10.268 31.732 4 24 4Z" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="24" cy="18" r="5" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M17 7H7M17 7v10" />
    </svg>
  );
}
