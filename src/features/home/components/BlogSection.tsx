import Image from "next/image";
import Link from "next/link";
import Section from "@/components/layout/Section";
import Button from "@/components/ui/Button";

const posts = [
  {
    image: "/images/blog-1.png",
    title: "Washing Machine Won't Drain? Try These 4 Simple Steps Before Calling a Pro",
    date: "01.02.2026",
    slug: "washing-machine-wont-drain",
  },
  {
    image: "/images/blog-2.png",
    title: "Dishwasher Not Cleaning Dishes? Here's How to Fix It Fast",
    date: "20.01.2026",
    slug: "dishwasher-not-cleaning",
  },
  {
    image: "/images/blog-3.png",
    title: "Why Your Oven Won't Heat Up: A Step-by-Step Diagnostic Guide",
    date: "10.01.2026",
    slug: "oven-wont-heat-up",
  },
];

export default function BlogSection() {
  return (
    <Section className="py-20 bg-white">
      <div className="flex items-end justify-between gap-4 mb-12 flex-wrap">
        <h2 className="font-heading font-bold text-black" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)", lineHeight: 1.15 }}>
          Our latest insight for helping you
        </h2>
        <Button variant="outline" size="md">
          View All Articles
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {posts.map((post, i) => (
          <Link
            key={i}
            href={`/blog/${post.slug}`}
            className="group flex flex-col gap-4 hover:no-underline"
          >
            <div className="relative w-full h-64 rounded-2xl overflow-hidden">
              <Image
                src={post.image}
                alt={post.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-body text-text-grey text-sm">{post.date}</span>
              <h4 className="font-heading font-bold text-black text-xl leading-tight group-hover:text-primary transition-colors">
                {post.title}
              </h4>
            </div>
          </Link>
        ))}
      </div>
    </Section>
  );
}
