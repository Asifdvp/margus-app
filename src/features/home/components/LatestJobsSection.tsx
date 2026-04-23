import Image from "next/image";
import Section from "@/components/layout/Section";
import Button from "@/components/ui/Button";

const jobs = [
  {
    image: "/images/job-image-1.png",
    title: "Refrigerator Repair — Cleveland",
    date: "01.02.2026",
    tag: "Refrigerator",
  },
  {
    image: "/images/job-image-2.png",
    title: "Washing Machine Repair — Parma",
    date: "28.01.2026",
    tag: "Washer",
  },
  {
    image: "/images/job-image-1.png",
    title: "Freezer Repair — Strongsville",
    date: "20.01.2026",
    tag: "Freezer",
  },
];

export default function LatestJobsSection() {
  return (
    <Section className="py-20 bg-light-grey">
      <div className="flex items-end justify-between gap-4 mb-12 flex-wrap">
        <h2 className="font-heading font-bold text-black" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.15 }}>
          Your Latest Jobs in Cleveland
        </h2>
        <Button variant="outline" size="md">
          View All Jobs
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job, i) => (
          <div key={i} className="bg-white rounded-2xl overflow-hidden hover:shadow-md transition-shadow">
            <div className="relative w-full h-56">
              <Image
                src={job.image}
                alt={job.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-3 mb-3">
                <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-body font-medium">
                  {job.tag}
                </span>
                <span className="font-body text-text-grey text-sm">{job.date}</span>
              </div>
              <h4 className="font-heading font-bold text-black text-xl leading-tight">
                {job.title}
              </h4>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
