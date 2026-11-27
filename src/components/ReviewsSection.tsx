import { TRAVELER_REVIEWS } from '../data/reviews';

export function ReviewsSection() {
  return (
    <section id="reviews" className="border-b border-[#D8E2DC] bg-[#EBF1EE]/55 py-16 lg:py-24">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#2E6F56] uppercase">
            TRAVELER FIELD NOTES
          </p>
          <h2 className="mt-2.5 font-serif text-[clamp(2rem,3.3vw,2.9rem)] leading-[1.08] text-[#0F2E22]">
            What Indian Families &amp; Travellers Say After Returning From the Hills.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#51665C]">
            Real feedback on what matters most in the Eastern Himalayas: punctual airport transfers, zero permit delays, steady mountain drivers, and stays that match what was promised.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {TRAVELER_REVIEWS.map((review) => (
            <article
              key={review.id}
              className="review-card flex flex-col justify-between border border-[#D8E2DC] bg-white p-6 sm:p-7"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EBF1EE] pb-3.5 font-mono text-[11px] text-[#2E6F56]">
                  <span>{review.circuit}</span>
                  <span className="text-[#51665C]">{review.region}</span>
                </div>

                <blockquote className="mt-4 text-[15px] leading-[1.68] text-[#162620]">
                  “{review.quote}”
                </blockquote>
              </div>

              <div className="mt-6 border-t border-[#D8E2DC] pt-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-[15px] font-semibold text-[#0F2E22]">
                    {review.travelerName}
                  </p>
                  <p className="font-mono text-[11.5px] text-[#51665C]">
                    {review.city}
                  </p>
                </div>
                <p className="mt-1.5 font-mono text-[11px] text-[#51665C]">
                  {review.highlightNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
