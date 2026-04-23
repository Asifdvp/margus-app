import Link from "next/link";

const services = [
  { title: "Kitchen Appliance Repair", description: "A short text explaining to the customer what this service does." },
  { title: "Refrigerator Repair", description: "A short text explaining to the customer what this service does." },
  { title: "Washing Machine Repair", description: "A short text explaining to the customer what this service does." },
  { title: "Dryer Repair", description: "A short text explaining to the customer what this service does." },
  { title: "Freezer Repair", description: "A short text explaining to the customer what this service does." },
  { title: "Dishwasher Repair", description: "A short text explaining to the customer what this service does." },
  { title: "Oven & Range Repair", description: "A short text explaining to the customer what this service does." },
  { title: "Microwave Repair", description: "A short text explaining to the customer what this service does." },
];

export default function ServicesSection() {
  return (
    /* Section wrapper: column gap:48px, width:1280, centered in 1440 */
    <div
      className="w-full bg-white flex justify-center"
      style={{ padding: "80px 0" }}
    >
      <div
        className="flex flex-col"
        style={{ width: 1280, gap: 48 }}
      >
        {/* SUNV92: row, gap:10px — left content + right cards */}
        <div className="flex flex-row" style={{ gap: 10 }}>

          {/* TT31CF: left content column — justifyContent:center, alignItems:flex-end, gap:16px */}
          <div
            className="flex flex-col"
            style={{
              flex: 1,
              justifyContent: "center",
              alignItems: "flex-end",
              gap: 16,
            }}
          >
            {/* Y0HS8J: heading row — H2 + body text side by side, gap:32px */}
            <div
              className="flex flex-row items-center w-full"
              style={{ gap: 32 }}
            >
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
                What We Do &<br />How We Help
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
                We specialize in fast, reliable, and affordable refrigerator and
                freezer services to keep your kitchen running smoothly. Whether
                you&apos;re dealing with cooling issues, strange noises, or complete
                breakdowns — our expert technicians are here to help.
              </p>
            </div>

            {/* Learn More button — padding:16px 36px, bg:#5723FF, radius:12px, gap:4px */}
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

          {/* 0U3JO5: cards grid — row, wrap, gap:24px */}
          <div
            className="flex flex-row flex-wrap"
            style={{ flex: 1, gap: 24, alignItems: "center" }}
          >
            {services.map((service, i) => (
              <ServiceCard key={i} {...service} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function ServiceCard({ title, description }: { title: string; description: string }) {
  return (
    /* UY5W37: column, justifyContent:space-between, padding:24px, 302×296, radius:12px */
    <div
      className="flex flex-col bg-[#F6F6F6]"
      style={{
        width: 302,
        height: 296,
        borderRadius: 12,
        padding: 24,
        justifyContent: "space-between",
      }}
    >
      {/* Icon — 64×64 */}
      <div
        style={{
          width: 64,
          height: 64,
          color: "#5723FF",
        }}
      >
        <FridgeIcon />
      </div>

      {/* D243SZ: card text — column, gap:16px */}
      <div className="flex flex-col" style={{ gap: 16 }}>
        <h4
          style={{
            fontFamily: "var(--font-work-sans), 'Work Sans', sans-serif",
            fontWeight: 700,
            fontSize: 24,
            lineHeight: "30px",
            color: "#141414",
            margin: 0,
          }}
        >
          {title}
        </h4>
        <p
          style={{
            fontFamily: "var(--font-manrope), Manrope, sans-serif",
            fontWeight: 400,
            fontSize: 16,
            lineHeight: "24px",
            color: "#535756",
            margin: 0,
          }}
        >
          {description}
        </p>
      </div>
    </div>
  );
}

function FridgeIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: "100%", height: "100%" }}>
      <rect x="12" y="6" width="40" height="52" rx="5" stroke="currentColor" strokeWidth="3" />
      <line x1="12" y1="26" x2="52" y2="26" stroke="currentColor" strokeWidth="3" />
      <line x1="21" y1="16" x2="21" y2="24" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <line x1="21" y1="36" x2="21" y2="48" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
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
