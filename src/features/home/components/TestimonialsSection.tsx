import Image from "next/image";
import Section from "@/components/layout/Section";

const testimonials = [
  {
    avatar: "/images/testimonial-avatar.png",
    name: "Name Surname",
    location: "New York, Manhattan",
    review:
      "I called them when my fridge suddenly stopped cooling, and they showed up within a few hours. The technician was professional, explained everything clearly, and fixed the problem on the spot. Excellent service at a fair price — I highly recommend them!",
    rating: 5,
  },
  {
    avatar: "/images/avatar-1.png",
    name: "John Smith",
    location: "Cleveland, Ohio",
    review:
      "I called them when my fridge suddenly stopped cooling, and they showed up within a few hours. The technician was professional, explained everything clearly.",
    rating: 5,
  },
  {
    avatar: "/images/avatar-2.png",
    name: "Maria Garcia",
    location: "Parma, Ohio",
    review:
      "I called them when my fridge suddenly stopped cooling, and they showed up within a few hours. The technician was professional, explained everything.",
    rating: 5,
  },
];

export default function TestimonialsSection() {
  return (
    <Section className="py-20 bg-light-grey">
      <div className="text-center mb-14">
        <h2 className="font-heading font-bold text-black" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.15 }}>
          Real Stories.<br />Real Satisfaction.
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((t, i) => (
          <div
            key={i}
            className="bg-white rounded-2xl p-7 flex flex-col gap-5"
          >
            {/* Stars */}
            <div className="flex gap-1">
              {Array.from({ length: t.rating }).map((_, j) => (
                <StarIcon key={j} />
              ))}
            </div>

            {/* Review text */}
            <p className="font-body text-text-secondary text-base leading-6 flex-1">{t.review}</p>

            {/* Author */}
            <div className="flex items-center gap-3 pt-4 border-t border-dark-grey/20">
              <div className="w-12 h-12 rounded-full overflow-hidden bg-light-grey shrink-0">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={48}
                  height={48}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-body font-medium text-black text-base">{t.name}</p>
                <p className="font-body text-text-grey text-sm">{t.location}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

function StarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="#FFBF3D">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}
