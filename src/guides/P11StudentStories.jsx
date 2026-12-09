import GuidePage, { H2, H3, P, Table, CtaBox, Note, GuideLink } from './GuidePage';
import { GUIDE_IMAGES } from '../data/images';
import {
  STUDENT_STORIES,
  TESTIMONIALS,
  STUDENT_VIDEOS,
  STORY_STATS,
  GOOGLE_RATING,
  GOOGLE_REVIEWS_URL,
  PHONE_DISPLAY,
} from '../data/site';

const faqs = [
  {
    q: 'Are these real students?',
    a: 'Yes. Every story is from a student who studied with Italy Education Consultants and gave written permission to share it.',
  },
  {
    q: 'Can I speak to a current student in Italy?',
    a: 'Often yes. Ask us, and we’ll try to connect you with a student at your target university.',
  },
  {
    q: 'Which Italian universities do your students attend?',
    a: 'Our students study at public universities across Italy. Ask us for the current list for your field.',
  },
];

/**
 * One student card. Rendered only from real, consented entries in
 * STUDENT_STORIES — there is deliberately no fallback or sample card, so an
 * empty array can never produce an invented story.
 */
function StoryCard({ story }) {
  return (
    <article className="mt-8 rounded-2xl border border-forest/10 bg-ivory/60 p-7 sm:p-8">
      <H3>
        {story.name}, {story.course}, {story.university}, {story.city}
      </H3>
      <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 text-[14px] text-charcoal/65">
        {story.from && (
          <div className="flex gap-1.5">
            <dt className="font-semibold text-forest">From:</dt>
            <dd>{story.from}</dd>
          </div>
        )}
        {story.background && (
          <div className="flex gap-1.5">
            <dt className="font-semibold text-forest">Background:</dt>
            <dd>{story.background}</dd>
          </div>
        )}
        {story.intake && (
          <div className="flex gap-1.5">
            <dt className="font-semibold text-forest">Intake:</dt>
            <dd>{story.intake}</dd>
          </div>
        )}
      </dl>
      {story.challenge && (
        <P>
          <strong className="font-semibold text-forest">Challenge:</strong> {story.challenge}
        </P>
      )}
      {story.whatWeDid && (
        <P>
          <strong className="font-semibold text-forest">What we did:</strong> {story.whatWeDid}
        </P>
      )}
      {story.outcome && (
        <P>
          <strong className="font-semibold text-forest">Outcome:</strong> {story.outcome}
        </P>
      )}
      {story.quote && (
        <blockquote className="mt-5 border-l-2 border-terracotta pl-5 text-[16.5px] italic leading-relaxed text-charcoal/80">
          “{story.quote}”
        </blockquote>
      )}
    </article>
  );
}

export default function P11StudentStories() {
  const statRows = [
    ['Students guided to Italy', STORY_STATS.studentsGuided],
    ['Italian universities our students attend', STORY_STATS.universitiesAttended],
    ['DSU scholarships won', STORY_STATS.dsuScholarshipsWon],
    ['Google rating', GOOGLE_RATING ? `★${GOOGLE_RATING.stars} (${GOOGLE_RATING.count} reviews)` : null],
  ].filter(([, v]) => v);

  return (
    <GuidePage
      meta={{
        path: '/student-stories/',
        breadcrumb: 'Student Reviews',
        h1: 'Student Reviews: From Delhi to Italy',
        subheading: 'Real students, real universities, in their own words.',
        lastUpdated: '19 November 2026',
      }}
      hero={GUIDE_IMAGES.P11}
      ctaLabel="Start your own story"
      faqs={faqs}
      relatedIds={['P1', 'P6']}
      formId="stories_p11"
      finalCta={{
        heading: 'Start your journey to Italy',
        text: 'Book a free profile check at Italy Education Consultants, Rajouri Garden, and take the first step your seniors took.',
        formHeading: 'Start your own story',
      }}
    >
      <P>
        Every year, students walk into our Rajouri Garden office with a marksheet, a dream course
        and a lot of questions. A few months later, they’re in Bologna, Padua, Milan or Turin.
        Here are some of their journeys: the universities they chose, the scholarships they won
        and what the visa process was really like. Every story is shared with the student’s
        permission.
      </P>

      {STUDENT_VIDEOS.length > 0 && (
        <>
          <H2 id="videos">Featured video reviews</H2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {STUDENT_VIDEOS.map((v) => (
              <figure key={v.youtubeId}>
                <div className="aspect-video overflow-hidden rounded-2xl bg-forest-800">
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${v.youtubeId}`}
                    title={v.caption}
                    loading="lazy"
                    allow="accelerometer; clipboard-write; encrypted-media; picture-in-picture"
                    allowFullScreen
                    className="h-full w-full border-0"
                  />
                </div>
                <figcaption className="mt-2.5 text-[14px] text-charcoal/60">{v.caption}</figcaption>
              </figure>
            ))}
          </div>
        </>
      )}

      <H2 id="journeys">Our students’ journeys</H2>
      {STUDENT_STORIES.length > 0 ? (
        STUDENT_STORIES.map((story) => <StoryCard key={story.name + story.university} story={story} />)
      ) : (
        <Note title="Full journeys coming soon">
          We are collecting written consent from students currently studying in Italy before
          publishing their full journeys here. We will never publish an invented or anonymous
          story. In the meantime, the reviews our students have left on Google are below. If you
          studied with us and would like to share your journey, call {PHONE_DISPLAY}. See “Share
          your story” below.
        </Note>
      )}

      <CtaBox label="Start your own story">
        Your story could start with a free profile check at Rajouri Garden.
      </CtaBox>

      {statRows.length > 0 && (
        <>
          <H2 id="at-a-glance">At a glance</H2>
          <Table head={['What', 'Number']} rows={statRows} />
        </>
      )}

      <H2 id="google-reviews">What students say on Google</H2>
      <P>
        These are reviews students have left on our Google Business Profile, quoted as excerpts.
        Nothing is reworded and no claim is added: spelling and capitalisation are tidied where a
        sentence would otherwise be hard to read, and each quote is cut at a sentence boundary.
        Read them in full, unedited and alongside every other review, on Google.
      </P>

      {TESTIMONIALS.map((t) => (
        <figure
          key={t.name}
          className="mt-6 rounded-2xl border border-forest/10 bg-ivory/60 p-6 sm:p-7"
        >
          <blockquote className="text-[16px] leading-relaxed text-charcoal/80">
            “{t.quote}”
          </blockquote>
          <figcaption className="mt-4 flex items-center gap-2.5 text-[14px]">
            <span
              aria-hidden="true"
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-forest/10 text-[11px] font-bold text-forest"
            >
              {t.initials}
            </span>
            <span className="font-semibold text-forest">{t.name}</span>
            <span className="text-charcoal/45">· {t.meta}</span>
          </figcaption>
        </figure>
      ))}

      <P>
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-terracotta underline decoration-terracotta/30 underline-offset-2 hover:text-terracotta-700"
        >
          Read our Google reviews
        </a>
        {'  '}
        {/* [ADD] Embed the Google reviews widget for THIS listing only.
            No self-made review or AggregateRating schema — the brief rules it
            out and Google may treat self-serving review markup as spam. */}
      </P>

      <H2 id="share">Share your story</H2>
      <P>
        Already studying in Italy with us? We’d love to hear from you. Send us a 30–60 second
        video: your name, course, city, and one thing that surprised you about Italy. Call{' '}
        {PHONE_DISPLAY} and we’ll tell you where to send it.
      </P>

      <H2 id="start">Where these journeys begin</H2>
      <P>
        Nearly every story on this page started the same way: a free profile check, an honest
        shortlist, and then the long middle part: the{' '}
        <GuideLink id="P4">Declaration of Value</GuideLink>, the{' '}
        <GuideLink id="P6">DSU file</GuideLink>, the{' '}
        <GuideLink id="P10">Universitaly pre-enrolment</GuideLink> and the{' '}
        <GuideLink id="P3">visa appointment</GuideLink>. If you are at the beginning of that
        road, start with <GuideLink id="P1">Italy university admissions</GuideLink> and work
        forward from there.
      </P>
    </GuidePage>
  );
}
