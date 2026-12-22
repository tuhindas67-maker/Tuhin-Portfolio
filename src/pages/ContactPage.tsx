import { ArrowUpRight } from 'lucide-react';
import { ChapterPager } from '../components/ChapterPager';
import { EmptyArchiveNotice } from '../components/EmptyArchiveNotice';
import { CONTACT_DETAILS } from '../content/contact';

interface ContactPageProps {
  onNavigate?: (path: string) => void;
}

export function ContactPage({ onNavigate }: ContactPageProps) {
  const hasDirectContact =
    Boolean(CONTACT_DETAILS.email) ||
    Boolean(CONTACT_DETAILS.location) ||
    CONTACT_DETAILS.profiles.length > 0;

  return (
    <div>
      {/* Full-Bleed Correspondence Desk */}
      <section className="min-h-[60vh] bg-surface-alt">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 md:py-24 lg:px-14">
          <div className="exhibit-rise flex items-center gap-3 font-mono text-xs text-muted">
            <span className="text-accent">08</span>
            <span aria-hidden="true" className="inline-block h-px w-6 bg-accent-rose" />
            <span>Correspondence</span>
          </div>

          <h1 className="exhibit-rise-2 mt-6 font-display text-4xl font-normal leading-[1.06] tracking-tight text-fg sm:text-5xl lg:text-[4.25rem]">
            Contact
          </h1>

          <p className="exhibit-rise-3 mt-6 max-w-2xl font-reading text-xl leading-relaxed text-fg-soft md:text-[1.375rem]">
            {CONTACT_DETAILS.intro}
          </p>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="border border-rule bg-bg p-7 sm:p-10 lg:col-span-7">
              {hasDirectContact ? (
                <dl className="divide-y divide-rule">
                  {CONTACT_DETAILS.email && (
                    <div className="py-6 first:pt-0">
                      <dt className="font-mono text-xs text-muted">Email</dt>
                      <dd className="mt-2">
                        <a
                          href={`mailto:${CONTACT_DETAILS.email}`}
                          className="font-display text-3xl text-fg underline decoration-rule underline-offset-8 transition-colors hover:text-accent hover:decoration-accent"
                        >
                          {CONTACT_DETAILS.email}
                        </a>
                      </dd>
                    </div>
                  )}

                  {CONTACT_DETAILS.location && (
                    <div className="py-6">
                      <dt className="font-mono text-xs text-muted">Location</dt>
                      <dd className="mt-2 font-reading text-xl text-fg">
                        {CONTACT_DETAILS.location}
                      </dd>
                    </div>
                  )}

                  {CONTACT_DETAILS.profiles.map((profile) => (
                    <div key={profile.label} className="py-6 last:pb-0">
                      <dt className="font-mono text-xs text-muted">{profile.label}</dt>
                      <dd className="mt-2">
                        <a
                          href={profile.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[40px] items-center gap-1.5 font-display text-2xl text-fg underline decoration-rule underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                        >
                          <span>{profile.value}</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                        {profile.note && (
                          <p className="mt-1.5 text-xs text-muted">{profile.note}</p>
                        )}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <EmptyArchiveNotice
                  label="Direct Details"
                  message="Contact details will appear here once added by the owner."
                  guidance="Edit src/content/contact.ts to publish your preferred email address or public social profile links."
                />
              )}
            </div>

            <aside className="polarity-inverted bg-fg p-8 text-bg sm:p-10 lg:col-span-5">
              <p className="font-mono text-xs tracking-[0.14em] text-bg/70">
                Published Author Store
              </p>
              <a
                href={CONTACT_DETAILS.authorPlatform.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[44px] items-center gap-2 font-display text-3xl underline decoration-bg/45 underline-offset-4 transition-opacity hover:opacity-80"
              >
                <span>{CONTACT_DETAILS.authorPlatform.value}</span>
                <ArrowUpRight className="h-5 w-5 shrink-0" aria-hidden="true" />
              </a>
              <p className="mt-6 border-t border-bg/20 pt-5 text-xs leading-relaxed text-bg/75">
                Individual Pothi print and Google Play Books ebook links are listed on the Writing &amp; Publications page.
              </p>
            </aside>
          </div>
        </div>
      </section>

      <ChapterPager currentId="contact" onNavigate={onNavigate} />
    </div>
  );
}
