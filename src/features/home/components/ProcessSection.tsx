import Link from "next/link";

const steps = [
  {
    number: "01",
    title: "Request & Schedule",
    description:
      "Getting started is quick and easy. You can reach out to us by phone, email, or through our online booking form. Once we receive your request, we schedule a convenient appointment.",
    icon: <ScheduleIcon />,
  },
  {
    number: "02",
    title: "Diagnosis & Quote",
    description:
      "Our certified technician will arrive at your location on time, fully equipped with the tools and knowledge to assess your appliance and provide a transparent quote.",
    icon: <DiagnosisIcon />,
  },
  {
    number: "03",
    title: "Repair & Replace",
    description:
      "Once you approve the quote, we move forward with the repair. We use only high-quality, manufacturer-approved parts to ensure long-term performance and durability.",
    icon: <RepairIcon />,
  },
  {
    number: "04",
    title: "Test & Guarantee",
    description:
      "After the repair is completed, we thoroughly test your appliance to ensure it's running at optimal performance. We double-check all settings and guarantee our work.",
    icon: <TestIcon />,
  },
];

export default function ProcessSection() {
  return (
    /* 6CQUQ9: column, gap:56px, width:1280, centered */
    <div className="w-full bg-white flex justify-center" style={{ padding: "80px 0" }}>
      <div className="flex flex-col" style={{ width: 1280, gap: 56 }}>

        {/* Top: OK6965 row — heading content + button */}
        <div className="flex flex-row" style={{ gap: 10 }}>
          {/* TT31CF: column, justifyContent:center, alignItems:flex-end, gap:16px */}
          <div
            className="flex flex-col w-full"
            style={{ justifyContent: "center", alignItems: "flex-end", gap: 16 }}
          >
            {/* Y0HS8J: H2 + body ROW, gap:32px */}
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
                How We Work a Simple 4-Step Process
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
                At Margus Appliance, we&apos;re committed to keeping your kitchen cool
                and your food fresh. With years of hands-on experience in refrigerator
                and freezer repair, our mission is simple: to provide fast, honest, and
                expert service that our customers can depend on.
              </p>
            </div>

            {/* Button: padding:16px 36px, bg:#5723FF, radius:12px */}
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
        </div>

        {/* 0O6BOA: 2×2 cards grid — each card 628×270, gap:24px */}
        <div
          className="grid"
          style={{
            gridTemplateColumns: "628px 628px",
            gap: 24,
            width: 1280,
          }}
        >
          {steps.map((step) => (
            <ProcessCard key={step.number} {...step} />
          ))}
        </div>

      </div>
    </div>
  );
}

/* AIDDU8: column, justifyContent:space-between, padding:24px, 628×270, radius:12px, bg:#F6F6F6 */
function ProcessCard({
  number,
  title,
  description,
  icon,
}: {
  number: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}) {
  return (
    <div
      className="flex flex-col bg-[#F6F6F6]"
      style={{
        width: 628,
        height: 270,
        borderRadius: 12,
        padding: 24,
        justifyContent: "space-between",
      }}
    >
      {/* Top: icon 64×64 with step number overlay */}
      <div className="relative" style={{ width: 64, height: 64 }}>
        <div style={{ width: 64, height: 64, color: "#5723FF" }}>{icon}</div>
        <span
          className="absolute"
          style={{
            right: -8,
            bottom: -8,
            background: "#5723FF",
            color: "white",
            borderRadius: "50%",
            width: 24,
            height: 24,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-work-sans), 'Work Sans', sans-serif",
            fontWeight: 700,
            fontSize: 12,
          }}
        >
          {number}
        </span>
      </div>

      {/* 265FOH: column, gap:20px */}
      <div className="flex flex-col" style={{ gap: 20 }}>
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
        {/* D9ZEOE: description */}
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

function ArrowIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M17 7H7M17 7v10" />
    </svg>
  );
}
function ScheduleIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" style={{ width: "100%", height: "100%" }}>
      <rect x="8" y="12" width="48" height="44" rx="4" stroke="currentColor" strokeWidth="3" />
      <line x1="8" y1="24" x2="56" y2="24" stroke="currentColor" strokeWidth="3" />
      <line x1="20" y1="6" x2="20" y2="18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <line x1="44" y1="6" x2="44" y2="18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
function DiagnosisIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" style={{ width: "100%", height: "100%" }}>
      <circle cx="28" cy="28" r="18" stroke="currentColor" strokeWidth="3" />
      <line x1="41" y1="41" x2="56" y2="56" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
function RepairIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" style={{ width: "100%", height: "100%" }}>
      <path d="M40 8C44 12 44 20 40 24L20 44C16 48 8 48 8 40L28 20C32 16 36 4 40 8Z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
      <line x1="36" y1="12" x2="52" y2="28" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
function TestIcon() {
  return (
    <svg viewBox="0 0 64 64" fill="none" style={{ width: "100%", height: "100%" }}>
      <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="3" />
      <path d="M20 32l8 8 16-16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
