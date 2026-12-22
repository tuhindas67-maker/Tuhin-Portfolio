import { ArrowUpRight } from 'lucide-react';
import { EmptyArchiveNotice } from '../components/EmptyArchiveNotice';
import { SectionHeader } from '../components/SectionHeader';
import { CONTACT_DETAILS } from '../content/contact';

export function ContactPage() {
  const hasDirectContact =
    Boolean(CONTACT_DETAILS.email) ||
    Boolean(CONTACT_DETAILS.location) ||
    CONTACT_DETAILS.profiles.length > 0;

  return (
    <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
      <SectionHeader
        index="08"
        label="Correspondence"
        title="Contact"
        subtitle={CONTACT_DETAILS.intro}
      />

      <section className="grid gap-12 py-16 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-7">
          {hasDirectContact ? (
            <dl className="divide-y divide-rule border-y border-rule">
              {CONTACT_DETAILS.email && (
                <div className="py-7">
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
                <div className="py-7">
                  <dt className="font-mono text-xs text-muted">Location</dt>
                  <dd className="mt-2 font-reading text-xl text-fg">
                    {CONTACT_DETAILS.location}
                  </dd>
                </div>
              )}

              {CONTACT_DETAILS.profiles.map((profile) => (
                <div key={profile.label} className="py-7">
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

        <aside className="border border-rule bg-surface p-7 sm:p-9 lg:col-span-5">
          <p className="font-mono text-xs text-accent">Published Author Store</p>
          <a
            href={CONTACT_DETAILS.authorPlatform.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-flex min-h-[44px] items-center gap-2 font-display text-2xl text-fg underline decoration-accent underline-offset-4 transition-colors hover:text-accent"
          >
            <span>{CONTACT_DETAILS.authorPlatform.value}</span>
            <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </a>
          <p className="mt-5 border-t border-rule pt-4 text-xs leading-relaxed text-muted">
            Individual Pothi print and Google Play Books ebook links are listed on the Writing &amp; Publications page.
          </p>
        </aside>
      </section>
    </div>
  );
}
