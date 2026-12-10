import React from "react";
import Link from "next/link";
import { ChevronRight, FileText, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";

export interface LegalBreadcrumb {
  label: string;
  href?: string;
}

export interface LegalClause {
  label?: string;
  text: string;
  subItems?: { label?: string; text: string }[];
}

export interface LegalSubsection {
  title: string;
  paragraphs: string[];
  bullets?: string[];
  afterBulletsParagraphs?: string[];
}

export interface LegalSectionItem {
  id: string;
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  clauses?: LegalClause[];
  subsections?: LegalSubsection[];
  afterSubsectionsParagraphs?: string[];
}

export interface LegalContactInfo {
  email: string;
  phone: string;
  phoneHref: string;
  addressText: string;
  addressUrl: string;
  shortAddressText?: string;
}

export interface LegalDocumentData {
  breadcrumbs: LegalBreadcrumb[];
  eyebrow: string;
  icon?: "shield" | "document";
  title: string;
  subtitle: string;
  contact: LegalContactInfo;
  introParagraphs: string[];
  sections: LegalSectionItem[];
}

function renderRichText(text: string, contact: LegalContactInfo): React.ReactNode {
  const { email, phone, phoneHref, addressText, addressUrl, shortAddressText } = contact;
  const tokens = text.split(
    /(\{\{EMAIL\}\}|\{\{PHONE\}\}|\{\{ADDRESS\}\}|\{\{SHORT_ADDRESS\}\})/
  );

  return tokens.map((part, index) => {
    if (part === "{{EMAIL}}") {
      return (
        <a
          key={index}
          href={`mailto:${email}`}
          className="font-semibold text-[#714236] underline underline-offset-4 decoration-[#CCB499] hover:text-[#714236] transition-colors"
        >
          {email}
        </a>
      );
    }

    if (part === "{{PHONE}}") {
      return (
        <a
          key={index}
          href={phoneHref}
          className="font-semibold text-[#714236] underline underline-offset-4 decoration-[#CCB499] hover:text-[#714236] transition-colors"
        >
          {phone}
        </a>
      );
    }

    if (part === "{{ADDRESS}}") {
      return (
        <a
          key={index}
          href={addressUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#714236] underline underline-offset-4 decoration-[#CCB499] hover:text-[#714236] transition-colors"
        >
          {addressText}
        </a>
      );
    }

    if (part === "{{SHORT_ADDRESS}}") {
      return (
        <a
          key={index}
          href={addressUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#714236] underline underline-offset-4 decoration-[#CCB499] hover:text-[#714236] transition-colors"
        >
          {shortAddressText || addressText}
        </a>
      );
    }

    return <React.Fragment key={index}>{part}</React.Fragment>;
  });
}

export function LegalDocumentSection({ data }: { data: LegalDocumentData }) {
  const {
    breadcrumbs,
    eyebrow,
    icon = "shield",
    title,
    subtitle,
    contact,
    introParagraphs,
    sections,
  } = data;

  const HeaderIcon = icon === "document" ? FileText : ShieldCheck;

  return (
    <section className="w-full bg-[#FAF6F1]">
      {/* Top Centered Breadcrumb Bar */}
      <div className="w-full bg-white border-b border-[#CCB499]/50 py-3 px-4">
        <nav
          aria-label="Breadcrumb"
          className="max-w-7xl mx-auto flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-widest text-[#4A413C]/70"
        >
          {breadcrumbs.map((crumb, idx) => {
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={crumb.label}>
                {idx > 0 && (
                  <ChevronRight className="w-3 h-3 text-[#CCB499] shrink-0" />
                )}
                {crumb.href && !isLast ? (
                  <Link
                    href={crumb.href}
                    className="hover:text-[#714236] transition-colors"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-[#4A413C] font-bold">{crumb.label}</span>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>

      {/* Header Banner */}
      <div className="bg-white border-b border-[#CCB499]/60">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#CCB499]/70 bg-white px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-[#714236]">
            <HeaderIcon className="w-3.5 h-3.5" />
            <span>{eyebrow}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-navy-900">
            {title}
          </h1>
          <p className="text-xs sm:text-sm font-medium text-[#4A413C]/75">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Quick Navigation Sidebar */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-5">
            <div className="rounded-xl border border-[#CCB499]/60 bg-white p-5 sm:p-6 shadow-sm space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#714236]">
                Contents
              </h2>
              <nav aria-label={`${title} sections`}>
                <ul className="space-y-2 text-xs sm:text-sm text-[#4A413C]">
                  {sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block py-0.5 hover:text-[#714236] transition-colors"
                      >
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>

            <div className="rounded-xl border border-[#CCB499]/60 bg-white p-5 sm:p-6 shadow-sm space-y-3 text-xs sm:text-sm text-[#4A413C]">
              <h2 className="text-xs font-bold uppercase tracking-widest text-[#714236]">
                Company Contact
              </h2>
              <a
                href={`mailto:${contact.email}`}
                className="flex items-center gap-2.5 hover:text-[#714236] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#714236] shrink-0" />
                <span className="font-medium">{contact.email}</span>
              </a>
              <a
                href={contact.phoneHref}
                className="flex items-center gap-2.5 hover:text-[#714236] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#714236] shrink-0" />
                <span className="font-medium">{contact.phone}</span>
              </a>
              <a
                href={contact.addressUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2.5 hover:text-[#714236] transition-colors leading-relaxed"
              >
                <MapPin className="w-4 h-4 text-[#714236] shrink-0 mt-0.5" />
                <span>{contact.addressText}</span>
              </a>
            </div>
          </aside>

          {/* Document Body */}
          <article className="lg:col-span-8 rounded-xl border border-[#CCB499]/60 bg-white p-6 sm:p-10 shadow-sm space-y-8">
            {introParagraphs.length > 0 && (
              <div className="space-y-4 pb-6 border-b border-[#CCB499]/40">
                {introParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-sm sm:text-base leading-relaxed text-[#4A413C]"
                  >
                    {renderRichText(paragraph, contact)}
                  </p>
                ))}
              </div>
            )}

            <div className="space-y-9">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="scroll-mt-24 space-y-4"
                >
                  <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-navy-900">
                    {section.title}
                  </h2>

                  {section.paragraphs?.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-sm sm:text-base leading-relaxed text-[#4A413C]"
                    >
                      {renderRichText(paragraph, contact)}
                    </p>
                  ))}

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base leading-relaxed text-[#4A413C]">
                      {section.bullets.map((bullet, bIdx) => (
                        <li key={bIdx}>{renderRichText(bullet, contact)}</li>
                      ))}
                    </ul>
                  )}

                  {section.clauses && section.clauses.length > 0 && (
                    <div className="space-y-3 pt-1">
                      {section.clauses.map((clause, cIdx) => (
                        <div
                          key={cIdx}
                          className="rounded-lg bg-[#FAF6F1]/70 border border-[#CCB499]/40 p-4 space-y-2.5"
                        >
                          <p className="text-sm sm:text-base leading-relaxed text-[#4A413C]">
                            {clause.label && (
                              <span className="font-bold text-[#714236] mr-2">
                                {clause.label}
                              </span>
                            )}
                            {renderRichText(clause.text, contact)}
                          </p>
                          {clause.subItems && clause.subItems.length > 0 && (
                            <ul className="space-y-1.5 pl-5 text-sm sm:text-base leading-relaxed text-[#4A413C]">
                              {clause.subItems.map((item, sIdx) => (
                                <li key={sIdx} className="flex gap-2">
                                  {item.label && (
                                    <span className="font-semibold text-[#714236] shrink-0">
                                      {item.label}
                                    </span>
                                  )}
                                  <span>{renderRichText(item.text, contact)}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {section.subsections && section.subsections.length > 0 && (
                    <div className="space-y-5 pt-1">
                      {section.subsections.map((sub) => (
                        <div
                          key={sub.title}
                          className="rounded-lg bg-[#FAF6F1]/70 border border-[#CCB499]/40 p-4 sm:p-5 space-y-3"
                        >
                          <h3 className="text-base sm:text-lg font-bold text-[#714236]">
                            {sub.title}
                          </h3>

                          {sub.paragraphs.map((subPara, spIdx) => (
                            <p
                              key={spIdx}
                              className="text-sm sm:text-base leading-relaxed text-[#4A413C]"
                            >
                              {renderRichText(subPara, contact)}
                            </p>
                          ))}

                          {sub.bullets && sub.bullets.length > 0 && (
                            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base leading-relaxed text-[#4A413C]">
                              {sub.bullets.map((subBullet, sbIdx) => (
                                <li key={sbIdx}>
                                  {renderRichText(subBullet, contact)}
                                </li>
                              ))}
                            </ul>
                          )}

                          {sub.afterBulletsParagraphs?.map((afterPara, apIdx) => (
                            <p
                              key={apIdx}
                              className="text-sm sm:text-base leading-relaxed text-[#4A413C]"
                            >
                              {renderRichText(afterPara, contact)}
                            </p>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}

                  {section.afterSubsectionsParagraphs?.map((paragraph, aIdx) => (
                    <p
                      key={aIdx}
                      className="text-sm sm:text-base leading-relaxed text-[#4A413C]"
                    >
                      {renderRichText(paragraph, contact)}
                    </p>
                  ))}
                </section>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
