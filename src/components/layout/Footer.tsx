import Image from "next/image";
import Link from "next/link";
import Section from "./Section";

const navLinks = [
  { href: "/about", label: "About us" },
  { href: "/services", label: "Service" },
  { href: "/jobs", label: "All Jobs" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact us" },
];

export default function Footer() {
  return (
    <footer className="bg-dark-bg text-white">
      <Section className="py-16">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 justify-between">
          {/* Brand */}
          <div className="flex flex-col gap-6 max-w-xs">
            <Image
              src="/images/logo.png"
              alt="Margus Appliance"
              width={160}
              height={54}
              className="h-10 w-auto object-contain brightness-200"
            />
            <p className="font-body text-white/60 text-base leading-6">
              Fast, reliable, and affordable appliance repair services in Cleveland,
              Parma, and surrounding areas.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-heading font-bold text-white text-lg mb-5">Navigation</p>
            <ul className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-body text-white/70 hover:text-white transition-colors text-base"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-heading font-bold text-white text-lg mb-5">Contact</p>
            <div className="flex flex-col gap-3">
              <a
                href="tel:+994502247300"
                className="font-body text-white/70 hover:text-white transition-colors text-base flex items-center gap-2"
              >
                <PhoneIcon />
                +994 50 224 73 00
              </a>
              <a
                href="mailto:Repair@gmail.com"
                className="font-body text-white/70 hover:text-white transition-colors text-base flex items-center gap-2"
              >
                <EmailIcon />
                Repair@gmail.com
              </a>
            </div>
          </div>

          {/* Social */}
          <div>
            <p className="font-heading font-bold text-white text-lg mb-5">Follow Us</p>
            <div className="flex gap-4">
              <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-xl bg-white/10 hover:bg-primary flex items-center justify-center transition-colors">
                <InstagramIcon />
              </a>
              <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-xl bg-white/10 hover:bg-primary flex items-center justify-center transition-colors">
                <FacebookIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-white/40 text-sm">
            © {new Date().getFullYear()} Margus Appliance. All rights reserved.
          </p>
        </div>
      </Section>
    </footer>
  );
}

function PhoneIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.8a19.79 19.79 0 01-3.07-8.68A2 2 0 012 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  );
}
