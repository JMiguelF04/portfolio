"use client";

import ContactForm from "@/components/ContactForm";
import type { ContactDetailData, LocalizedText, SocialLinkData } from "@/lib/site-types";

const t = (content: Record<string, LocalizedText>, key: string) =>
  content[key]?.en ?? "";

interface ContactSectionProps {
  content: Record<string, LocalizedText>;
  contactDetails: ContactDetailData[];
  socialLinks: SocialLinkData[];
}

export default function ContactSection({ content, contactDetails, socialLinks }: ContactSectionProps) {
  return (
    <section id="contacto" className="py-24 md:py-32 bg-bg-warm">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="section-label justify-center mb-4">{t(content, "contact.subtitle")}</span>
          <h2 className="font-display italic text-4xl md:text-6xl tracking-tight mb-6">
            {t(content, "contact.title")}
          </h2>
          <p className="text-text-secondary text-lg leading-relaxed">
            {t(content, "contact.description")}
          </p>
        </div>

        <ContactForm content={content} />

        {/* Contact grid */}
        <div className="grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12">
          {contactDetails.map((item) => {
            const isLink = Boolean(item.href);
            const Component = isLink ? "a" : "div";
            const linkProps = isLink
              ? {
                  href: item.href ?? undefined,
                  target: item.type === "website" ? "_blank" : undefined,
                  rel: item.type === "website" ? "noopener noreferrer" : undefined,
                }
              : {};

            return (
              <Component
                key={item.type}
                {...linkProps}
                className={`group p-6 rounded-2xl bg-bg-card border border-border text-center ${
                  isLink ? "hover:border-accent hover:shadow-lg hover:shadow-accent/5 transition-all duration-300 cursor-pointer" : ""
                }`}
              >
                <div className="text-xs text-text-muted uppercase tracking-widest font-medium mb-2">
                  {t(content, `contact.${item.type}`)}
                </div>
                <div className={`text-text font-medium text-sm ${isLink ? "group-hover:text-accent transition-colors" : ""}`}>
                  {item.valueEn}
                </div>
              </Component>
            );
          })}
        </div>

        {/* Social links */}
        <div className="text-center">
          <p className="text-text-muted text-sm mb-5">{t(content, "contact.findMe")}</p>
          <div className="flex gap-3 justify-center">
            {socialLinks
              .filter((link) => link.visibleInContact)
              .map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 flex items-center justify-center rounded-full border border-border text-text-muted hover:border-accent hover:text-accent hover:bg-accent-muted transition-all duration-300"
                  aria-label={link.label}
                >
                  {link.platform === "github" && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  )}
                  {link.platform === "linkedin" && (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                    </svg>
                  )}
                  {link.platform === "email" && (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  )}
                </a>
              ))}
          </div>
        </div>
      </div>
    </section>
  );
}
