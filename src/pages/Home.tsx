import { useState, useEffect } from 'react';
import { ChevronDown, Shield, Award, Users, ArrowRight, Quote } from 'lucide-react';
import RevealSection from '../components/RevealSection';
import { Page } from '../hooks/useRouter';

interface HomeProps {
  navigate: (page: Page) => void;
}

const stats = [
  { value: '500+', label: 'Cases Won' },
  { value: '15+', label: 'Years Experience' },
  { value: '98%', label: 'Success Rate' },
  { value: '24/7', label: 'Client Support' },
];

const whyUs = [
  {
    icon: Shield,
    title: 'Aggressive Representation',
    desc: 'We fight relentlessly for every client, leaving no stone unturned in building a powerful defense strategy tailored to your case.',
  },
  {
    icon: Award,
    title: 'Proven Results',
    desc: 'Hundreds of successful outcomes across criminal defense, family law, and complex business litigation spanning 15+ years.',
  },
  {
    icon: Users,
    title: 'Client-First Approach',
    desc: 'Your case becomes our priority from day one. We maintain open communication and transparency throughout every step.',
  },
];

const practiceAreas: { title: string; desc: string; page: Page; items: string[] }[] = [
  {
    title: 'Criminal Defense',
    desc: 'Aggressive representation for serious criminal charges including felonies, DUI, and federal cases.',
    page: 'criminal',
    items: ['Felony & Misdemeanor', 'DUI Defense', 'Drug Crimes', 'Federal Defense'],
  },
  {
    title: 'Family Law',
    desc: 'Compassionate yet assertive legal support through divorce, custody, and family disputes.',
    page: 'family',
    items: ['Divorce & Separation', 'Child Custody', 'Alimony', 'Domestic Matters'],
  },
  {
    title: 'Business Law',
    desc: 'Strategic legal counsel to protect your business interests and ensure long-term success.',
    page: 'business',
    items: ['Contracts & Review', 'Corporate Compliance', 'Business Disputes', 'Startup Support'],
  },
];

const testimonials = [
  {
    quote: 'Outstanding service. The team handled my case professionally and delivered exceptional results. I could not have asked for better representation.',
    name: 'James R.',
    case: 'Criminal Defense Client',
  },
  {
    quote: 'They guided me through a very difficult divorce with care and precision. My children and I are in a much better place thanks to their dedication.',
    name: 'Sarah M.',
    case: 'Family Law Client',
  },
  {
    quote: 'Our business faced a serious legal dispute and they resolved it swiftly and favorably. Professional, knowledgeable, and results-driven.',
    name: 'David K.',
    case: 'Business Law Client',
  },
];

export default function Home({ navigate }: HomeProps) {
  const [heroVisible, setHeroVisible] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main>
      {/* HERO */}
      <section
        className="relative min-h-screen flex flex-col justify-center px-6 lg:px-12 pt-20"
        style={{
          background: `linear-gradient(to bottom, rgba(0,0,0,0.65) 0%, rgba(10,10,10,0.92) 100%), url('https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1920&q=80') center/cover no-repeat`,
        }}
      >
        <div className="max-w-7xl mx-auto w-full">
          <div className="max-w-3xl">
            <p
              className={`text-gold text-sm tracking-[0.2em] uppercase mb-6 transition-all duration-700 ${
                heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
            >
              Law Office of Micheal
            </p>
            <h1
              className={`font-serif text-5xl sm:text-6xl lg:text-7xl leading-[1.1] font-bold mb-6 transition-all duration-700 delay-150 ${
                heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              When Your Future Is
              <br />
              <span className="text-gold">On The Line,</span>
              <br />
              Experience Matters
            </h1>
            <p
              className={`text-gray-300 text-lg leading-relaxed max-w-xl mb-10 transition-all duration-700 delay-300 ${
                heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              Trusted legal representation for high-stakes cases across the United States. We fight to protect your rights with precision strategy and relentless advocacy.
            </p>
            <div
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 delay-500 ${
                heroVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
            >
              <button
                onClick={() => navigate('contact')}
                className="px-8 py-4 bg-gold text-dark-DEFAULT text-sm font-medium tracking-wide hover:bg-gold-light transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(201,169,75,0.35)]"
              >
                Request Free Consultation
              </button>
              <button
                onClick={() => navigate('criminal')}
                className="px-8 py-4 border border-white/30 text-white text-sm font-medium tracking-wide hover:border-gold hover:text-gold transition-all duration-300 flex items-center gap-2 group"
              >
                Explore Practice Areas
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        <a
          href="#about"
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-gold/60 hover:text-gold transition-colors animate-bounce"
        >
          <ChevronDown size={28} />
        </a>
      </section>

      {/* STATS BAR */}
      <section id="about" className="bg-dark-card border-y border-dark-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <RevealSection key={stat.label} delay={(i % 4) as 0 | 1 | 2 | 3 | 4}>
                <div className="text-center">
                  <div className="font-serif text-4xl font-bold text-gold mb-2">{stat.value}</div>
                  <div className="text-gray-400 text-sm tracking-wide uppercase">{stat.label}</div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <RevealSection>
            <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4">Our Firm</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold mb-6 gold-line">
              Elite Legal Representation With a Record of Success
            </h2>
            <p className="text-gray-300 leading-relaxed mb-6">
              At the Law Office of Micheal, we provide elite legal services backed by a strong record of success. For over 15 years, our attorneys have been committed to protecting your rights with precision strategy and relentless advocacy.
            </p>
            <p className="text-gray-400 leading-relaxed">
              We understand that every case is unique, requiring a tailored approach that addresses the specific circumstances of your situation. Our team brings deep legal expertise and courtroom experience to every matter we handle.
            </p>
          </RevealSection>
          <RevealSection delay={2}>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1589578228447-e1a4e481c6c8?auto=format&fit=crop&w=800&q=80"
                alt="Law Office Interior"
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute -bottom-6 -left-6 bg-gold p-6 w-40">
                <div className="font-serif text-3xl font-bold text-dark-DEFAULT">15+</div>
                <div className="text-dark-DEFAULT text-xs font-medium tracking-wide uppercase mt-1">Years of Excellence</div>
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-dark-card border-y border-dark-border py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <RevealSection>
            <div className="text-center mb-16">
              <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4">Why Choose Us</p>
              <h2 className="font-serif text-4xl font-bold gold-line-center">
                The Standard of Legal Excellence
              </h2>
            </div>
          </RevealSection>
          <div className="grid md:grid-cols-3 gap-8">
            {whyUs.map((item, i) => {
              const Icon = item.icon;
              return (
                <RevealSection key={item.title} delay={(i + 1) as 1 | 2 | 3}>
                  <div className="group bg-dark-DEFAULT border border-dark-border p-8 hover:border-gold/40 transition-all duration-300 hover:-translate-y-2">
                    <div className="w-12 h-12 border border-gold/40 flex items-center justify-center mb-6 group-hover:border-gold group-hover:bg-gold/5 transition-all">
                      <Icon size={22} className="text-gold" />
                    </div>
                    <h3 className="font-serif text-xl font-semibold mb-4">{item.title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </RevealSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRACTICE AREAS */}
      <section id="practice" className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <RevealSection>
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4">What We Do</p>
            <h2 className="font-serif text-4xl font-bold gold-line-center">Practice Areas</h2>
          </div>
        </RevealSection>
        <div className="grid md:grid-cols-3 gap-8">
          {practiceAreas.map((area, i) => (
            <RevealSection key={area.title} delay={(i + 1) as 1 | 2 | 3}>
              <div className="group bg-dark-card border border-dark-border hover:border-gold/40 transition-all duration-300 overflow-hidden">
                <div className="p-8">
                  <h3 className="font-serif text-2xl font-semibold mb-4 group-hover:text-gold transition-colors">{area.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">{area.desc}</p>
                  <ul className="space-y-2 mb-8">
                    {area.items.map(item => (
                      <li key={item} className="flex items-center gap-2 text-gray-300 text-sm">
                        <span className="w-1 h-1 bg-gold rounded-full shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="border-t border-dark-border">
                  <button
                    onClick={() => navigate(area.page)}
                    className="w-full py-4 text-gold text-sm tracking-wide hover:bg-gold/5 transition-colors flex items-center justify-center gap-2 group/btn"
                  >
                    Learn More
                    <ArrowRight size={15} className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </RevealSection>
          ))}
        </div>
      </section>

      {/* TEAM */}
      <section id="team" className="bg-dark-card border-y border-dark-border py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <RevealSection>
            <div className="text-center mb-16">
              <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4">Our Attorneys</p>
              <h2 className="font-serif text-4xl font-bold gold-line-center">Meet the Team</h2>
            </div>
          </RevealSection>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Micheal',
                title: 'Founder & Lead Attorney',
                focus: 'Criminal Defense & Federal Litigation',
                img: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=600&q=80',
              },
              {
                name: 'Daniel Brooks',
                title: 'Senior Associate',
                focus: 'Family Law & Civil Litigation',
                img: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=600&q=80',
              },
              {
                name: 'Emily Stone',
                title: 'Legal Advisor',
                focus: 'Business Law & Corporate Compliance',
                img: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=600&q=80',
              },
            ].map((attorney, i) => (
              <RevealSection key={attorney.name} delay={(i + 1) as 1 | 2 | 3}>
                <div className="group bg-dark-DEFAULT border border-dark-border overflow-hidden hover:border-gold/40 transition-all duration-300">
                  <div className="overflow-hidden">
                    <img
                      src={attorney.img}
                      alt={attorney.name}
                      className="w-full h-72 object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-xl font-semibold">{attorney.name}</h3>
                    <p className="text-gold text-sm mt-1">{attorney.title}</p>
                    <p className="text-gray-500 text-xs mt-2 tracking-wide">{attorney.focus}</p>
                  </div>
                </div>
              </RevealSection>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-24">
        <RevealSection>
          <div className="text-center mb-16">
            <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4">Client Stories</p>
            <h2 className="font-serif text-4xl font-bold gold-line-center">What Clients Say</h2>
          </div>
        </RevealSection>
        <div className="max-w-3xl mx-auto">
          <RevealSection>
            <div className="relative bg-dark-card border border-dark-border p-10 text-center">
              <Quote size={36} className="text-gold/30 mx-auto mb-6" />
              <div className="min-h-[100px] flex items-center justify-center">
                <p className="text-gray-200 text-lg italic leading-relaxed transition-all duration-500">
                  "{testimonials[activeTestimonial].quote}"
                </p>
              </div>
              <div className="mt-8">
                <p className="text-gold font-semibold">{testimonials[activeTestimonial].name}</p>
                <p className="text-gray-500 text-sm mt-1">{testimonials[activeTestimonial].case}</p>
              </div>
              <div className="flex justify-center gap-2 mt-8">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === activeTestimonial ? 'bg-gold w-6' : 'bg-dark-border hover:bg-gold/40'
                    }`}
                  />
                ))}
              </div>
            </div>
          </RevealSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-dark-card border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-24 text-center">
          <RevealSection>
            <p className="text-gold text-xs tracking-[0.2em] uppercase mb-4">Take Action Now</p>
            <h2 className="font-serif text-4xl lg:text-5xl font-bold mb-6 max-w-2xl mx-auto">
              Get the Legal Help You Deserve Today
            </h2>
            <p className="text-gray-400 mb-10 max-w-xl mx-auto">
              Every moment counts in a legal matter. Contact us now for a confidential consultation and let us fight for the outcome you deserve.
            </p>
            <button
              onClick={() => navigate('contact')}
              className="px-10 py-4 bg-gold text-dark-DEFAULT text-sm font-medium tracking-wide hover:bg-gold-light transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(201,169,75,0.35)]"
            >
              Contact Our Firm
            </button>
          </RevealSection>
        </div>
      </section>
    </main>
  );
}
