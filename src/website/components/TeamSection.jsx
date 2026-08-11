import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, BookOpen, BriefcaseBusiness, CalendarDays, ExternalLink, Linkedin, Mail, Sparkles, UsersRound, X } from 'lucide-react';
import { teamProfiles } from '../teamProfiles';
import { useReveal } from '../hooks/useReveal';

const profileAccents = [
  'from-indigo-500 to-blue-600',
  'from-violet-500 to-indigo-600',
  'from-emerald-500 to-teal-600',
  'from-slate-700 to-slate-950',
];

function getInitials(name) {
  return name
    .split(' ')
    .filter((part) => part.toLowerCase() !== 'dr.')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export function TeamSection() {
  const reveal = useReveal();
  const [experienceMember, setExperienceMember] = useState(null);

  useEffect(() => {
    if (!experienceMember) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setExperienceMember(null);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [experienceMember]);

  return (
    <>
    <section
      id="team"
      ref={reveal.ref}
      className={`reveal scroll-mt-28 ${reveal.visible ? 'show' : ''} relative mt-10 overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-10`}
    >
      <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-100/70 blur-3xl" />
      <div className="relative flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-indigo-700">
            <UsersRound className="h-4 w-4" />
            The people behind PMEL
          </div>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-950 md:text-4xl">Meet our team</h2>
          <p className="mt-3 text-base leading-7 text-slate-600">
            A multidisciplinary group bringing together program leadership, field experience, data, and technology.
          </p>
        </div>
        <div className="flex w-fit items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50/90 px-4 py-3 shadow-sm">
          <div className="flex -space-x-2" aria-hidden="true">
            {teamProfiles.slice(0, 4).map((member, index) => (
              <span
                key={member.id}
                className={`grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-gradient-to-br text-[10px] font-extrabold text-white ${profileAccents[index % profileAccents.length]}`}
              >
                {getInitials(member.name)}
              </span>
            ))}
          </div>
          <div>
            <p className="text-sm font-extrabold text-slate-900">{teamProfiles.length} specialists</p>
            <p className="text-xs text-slate-500">One shared mission</p>
          </div>
        </div>
      </div>

      <div className="relative mt-10 grid gap-8 md:grid-cols-2 lg:gap-12">
        {teamProfiles.map((member, index) => (
          <article
            key={member.id}
            className="group flex min-h-[390px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/70"
          >
            <div className={`relative h-80 bg-gradient-to-br ${profileAccents[index % profileAccents.length]}`}>
              <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 80% 20%, white 0 2px, transparent 3px)', backgroundSize: '22px 22px' }} />
              <div className="absolute -bottom-20 left-6">
                {member.image ? (
                  <img src={member.image} alt={member.name} className="h-72 w-56 rounded-3xl border-4 border-white object-cover object-center shadow-2xl brightness-110 contrast-105 sm:h-80 sm:w-64" />
                ) : (
                  <div className={`grid h-40 w-40 place-items-center rounded-3xl border-4 border-white bg-gradient-to-br text-4xl font-extrabold text-white shadow-2xl ${profileAccents[index % profileAccents.length]}`}>
                    {getInitials(member.name)}
                  </div>
                )}
              </div>
              <Sparkles className="absolute right-4 top-4 h-5 w-5 text-white/70 transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110" />
            </div>

            <div className="flex flex-1 flex-col px-6 pb-6 pt-28">
              <div>
                <h3 className="text-lg font-extrabold tracking-tight text-slate-950">{member.name}</h3>
                <p className="mt-1 text-sm font-bold text-indigo-600">{member.role}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.11em] text-slate-400">{member.focus}</p>
              </div>

              <p className="mt-4 text-sm leading-6 text-slate-600">{member.bio}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {member.expertise.map((skill) => (
                  <span key={skill} className="rounded-lg bg-slate-100 px-2 py-1 text-[11px] font-semibold text-slate-600">
                    {skill}
                  </span>
                ))}
              </div>

              {member.experience?.length > 0 && (
                <div className="mt-auto flex items-center gap-2 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setExperienceMember({ member, view: 'experience' })}
                    className="flex min-w-0 flex-1 items-center justify-between text-left text-sm font-bold text-indigo-600 transition hover:text-indigo-800"
                  >
                    <span className="inline-flex items-center gap-2">
                      <BriefcaseBusiness className="h-4 w-4" />
                      View experience
                    </span>
                    <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-xs">{member.experience.length}</span>
                  </button>
                  {member.books?.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setExperienceMember({ member, view: 'books' })}
                      aria-label={`View books by ${member.name}`}
                      title="View books"
                      className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-indigo-100 bg-indigo-50 text-indigo-600 transition hover:border-indigo-200 hover:bg-indigo-100 hover:text-indigo-800"
                    >
                      <BookOpen className="h-4 w-4" />
                      <span className="absolute -right-1.5 -top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-indigo-600 px-1 text-[9px] font-extrabold text-white">{member.books.length}</span>
                    </button>
                  )}
                </div>
              )}

              {(member.email || member.linkedin) && (
                <div className={`${member.experience?.length ? 'mt-3' : 'mt-auto border-t border-slate-100 pt-4'} flex items-center gap-2`}>
                  {member.email && (
                    <a href={`mailto:${member.email}`} aria-label={`Email ${member.name}`} className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700">
                      <Mail className="h-4 w-4" />
                    </a>
                  )}
                  {member.linkedin && (
                    <a href={member.linkedin} target="_blank" rel="noreferrer" aria-label={`${member.name} on LinkedIn`} className="rounded-lg border border-slate-200 p-2 text-slate-500 transition hover:border-indigo-200 hover:bg-indigo-50 hover:text-indigo-700">
                      <Linkedin className="h-4 w-4" />
                    </a>
                  )}
                  <span className="ml-auto inline-flex items-center gap-1 text-xs font-bold text-slate-400">
                    Profile <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
    {experienceMember && <ExperienceDialog member={experienceMember.member} initialView={experienceMember.view} onClose={() => setExperienceMember(null)} />}
    </>
  );
}

function ExperienceDialog({ member, initialView, onClose }) {
  const [activeView, setActiveView] = useState(initialView || 'experience');

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="experience-dialog-title"
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
      >
        <header className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-slate-100 bg-white/95 px-6 py-5 backdrop-blur md:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-indigo-600">Team profile</p>
            <h3 id="experience-dialog-title" className="mt-1 text-2xl font-extrabold tracking-tight text-slate-950">{member.name}</h3>
            <p className="mt-1 text-sm font-semibold text-slate-500">{member.role}</p>
          </div>
          <div className="flex items-center gap-2">
            {member.books?.length > 0 && (
              <button
                type="button"
                onClick={() => setActiveView(activeView === 'books' ? 'experience' : 'books')}
                aria-label={activeView === 'books' ? 'View experience' : 'View books'}
                className={`inline-flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-bold transition ${activeView === 'books' ? 'border-indigo-200 bg-indigo-50 text-indigo-700' : 'border-slate-200 text-slate-600 hover:bg-slate-100'}`}
              >
                {activeView === 'books' ? <BriefcaseBusiness className="h-4 w-4" /> : <BookOpen className="h-4 w-4" />}
                <span className="hidden sm:inline">{activeView === 'books' ? 'Experience' : `Books (${member.books.length})`}</span>
              </button>
            )}
            <button type="button" onClick={onClose} aria-label="Close profile details" className="rounded-xl border border-slate-200 p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900">
              <X className="h-5 w-5" />
            </button>
          </div>
        </header>

        <div className="px-6 py-6 md:px-8 md:py-8">
          {activeView === 'books' ? (
            <BooksView books={member.books} />
          ) : (
            <ExperienceView experience={member.experience} />
          )}
        </div>
      </section>
    </div>,
    document.body,
  );
}

function ExperienceView({ experience }) {
  return (
    <>
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-100 text-indigo-700"><BriefcaseBusiness className="h-5 w-5" /></span>
        <h4 className="text-xl font-extrabold text-slate-950">Experience</h4>
      </div>
      <ol className="relative mt-6 space-y-7 border-l-2 border-indigo-100 pl-7">
        {experience.map((item, index) => (
          <li key={`${item.title}-${item.organization}-${item.period}`} className="relative">
            <span className="absolute -left-[2.15rem] top-1 h-3.5 w-3.5 rounded-full border-4 border-white bg-indigo-600 ring-2 ring-indigo-100" />
            <h5 className="text-base font-extrabold text-slate-950">{item.title}</h5>
            <p className="mt-1 text-sm font-bold text-indigo-600">{item.organization}</p>
            <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs font-medium text-slate-500">
              {item.period && <span className="inline-flex items-center gap-1.5"><CalendarDays className="h-3.5 w-3.5" />{item.period}</span>}
              {item.location && <span>{item.location}</span>}
            </div>
            {item.description && <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>}
            {index < experience.length - 1 && <span className="sr-only">Previous role</span>}
          </li>
        ))}
      </ol>
    </>
  );
}

function BooksView({ books }) {
  return (
    <>
      <div className="flex items-center gap-2">
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-100 text-indigo-700"><BookOpen className="h-5 w-5" /></span>
        <h4 className="text-xl font-extrabold text-slate-950">Books</h4>
      </div>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        {books.map((book, index) => {
          const content = (
            <>
              {book.cover ? (
                <img
                  src={book.cover}
                  alt={`${book.title} book cover`}
                  className="h-40 w-28 shrink-0 rounded-xl border border-slate-200 object-cover shadow-md"
                />
              ) : (
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 text-white shadow-sm"><BookOpen className="h-5 w-5" /></span>
              )}
              <span className="min-w-0 flex-1">
                <span className="block font-extrabold text-slate-950">{book.title}</span>
                <span className="mt-1 block text-xs leading-5 text-slate-500">{book.subtitle}</span>
              </span>
              {book.url && <ExternalLink className="h-4 w-4 shrink-0 text-slate-400" />}
            </>
          );

          return book.url ? (
            <a key={`${book.title}-${index}`} href={book.url} target="_blank" rel="noreferrer" className="flex items-start gap-3 rounded-2xl border border-slate-200 p-4 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md">{content}</a>
          ) : (
            <div key={`${book.title}-${index}`} className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4">{content}</div>
          );
        })}
      </div>
    </>
  );
}
