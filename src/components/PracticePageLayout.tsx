import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import RevealSection from './RevealSection';
import { Page } from '../hooks/useRouter';

interface PracticePageLayoutProps {
  navigate: (page: Page) => void;
  heroImage: string;
  badge: string;
  title: string;
  subtitle: string;
  intro: string;
  body: string;
  services: { title: string; items: string[] }[];
  quote: string;
  ctaLabel?: string;
}

export default function PracticePageLayout({
  navigate,
  heroImage,
  badge,
  title,
  subtitle,
  intro,
  body,
  services,
  quote,
  ctaLabel = 'Request Consultation',
}: PracticePageLayoutProps) {
  return (
    <main className="pt-20">
      {/* HERO */}
      <section
        className="relative h-[55vh] flex items-end"
        style={{
          background: `linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(10,10,10,0.92) 100%), url('${heroImage}') center/cover no-repeat`,
        }}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 w-full pb-16">
          <button
            onClick={() => navigate('home')}
            className="flex items-center gap-2 text-gray-400 hover:text-gold transition-colors text-sm mb-8 group"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
            Back to Home
          </button>
          <p className="text-gold text-xs tracking-[0.2em] uppercase mb-3">{badge}</p>
          <h1 className="font-serif text-5xl lg:text-6xl font-bold">{title}</h1>
          <p className="text-gray-300 mt-3 text-lg">{subtitle}</p>
        </div>
      </section>

      {/* INTRO */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <RevealSection>
            <h2 className="font-serif text-3xl font-bold mb-6 gold-line">{intro}</h2>
            <p className="text-gray-300 leading-relaxed">{body}</p>
          </RevealSection>
          <RevealSection delay={2}>
            <div className="bg-dark-card border border-dark-border p-8">
              <Quote>{quote}</Quote>
              <button
                onClick={() => navigate('contact')}
                className="mt-8 w-full py-4 bg-gold text-dark-DEFAULT text-sm font-medium tracking-wide hover:bg-gold-light transition-all duration-300 hover:-translate-y-1 flex items-center justify-center gap-2 group"
              >
                {ctaLabel}
                <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-dark-card border-y border-dark-border py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <RevealSection>
            <div className="text-center mb-14">
              <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4">Our Services</p>
              <h2 className="font-serif text-4xl font-bold gold-line-center">Areas We Cover</h2>
            </div>
          </RevealSection>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <RevealSection key={service.title} delay={((i % 3) + 1) as 1 | 2 | 3}>
                <div className="bg-dark-DEFAULT border border-dark-border p-6 hover:border-gold/40 transition-all duration-300 group">
                  <h3 className="font-serif text-lg font-semibold mb-4 group-hover:text-gold transition-colors">
                    {service.title}
                  </h3>
                  <ul className="space-y-2">
                    {service.items.map(item => (
                      <li key={item} className="flex items-start gap-2 text-gray-400 text-sm">
                        <CheckCircle size={13} className="text-gold mt-0.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20 text-center">
        <RevealSection>
          <h2 className="font-serif text-4xl font-bold mb-6">Ready to Discuss Your Case?</h2>
          <p className="text-gray-400 mb-10 max-w-xl mx-auto">
            Schedule a confidential consultation with our experienced attorneys today.
          </p>
          <button
            onClick={() => navigate('contact')}
            className="px-10 py-4 bg-gold text-dark-DEFAULT text-sm font-medium tracking-wide hover:bg-gold-light transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(201,169,75,0.35)]"
          >
            {ctaLabel}
          </button>
        </RevealSection>
      </section>
    </main>
  );
}

function Quote({ children }: { children: string }) {
  return (
    <div className="border-l-2 border-gold pl-5">
      <p className="text-gray-300 italic leading-relaxed text-sm">"{children}"</p>
    </div>
  );
}
