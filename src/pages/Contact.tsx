import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import { supabase } from '../lib/supabase';
import RevealSection from '../components/RevealSection';
import { Page } from '../hooks/useRouter';

interface ContactProps {
  navigate: (page: Page) => void;
}

interface FormData {
  name: string;
  email: string;
  phone: string;
  case_type: string;
  message: string;
}

const initialForm: FormData = {
  name: '',
  email: '',
  phone: '',
  case_type: '',
  message: '',
};

export default function Contact({ navigate }: ContactProps) {
  const [form, setForm] = useState<FormData>(initialForm);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return;

    setStatus('loading');
    setErrorMsg('');

    const { error } = await supabase.from('contact_submissions').insert([
      {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        case_type: form.case_type || 'other',
        message: form.message.trim(),
      },
    ]);

    if (error) {
      setStatus('error');
      setErrorMsg('Something went wrong. Please try again or call us directly.');
    } else {
      setStatus('success');
      setForm(initialForm);
    }
  };

  const inputClass =
    'w-full bg-dark-DEFAULT border border-dark-border text-white placeholder-gray-600 px-4 py-3 text-sm focus:outline-none focus:border-gold transition-colors';

  return (
    <main className="pt-20">
      {/* HERO */}
      <section
        className="relative h-[40vh] flex items-end"
        style={{
          background: `linear-gradient(to bottom, rgba(0,0,0,0.4) 0%, rgba(10,10,10,0.95) 100%), url('https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=1920&q=80') center/cover no-repeat`,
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
          <p className="text-gold text-xs tracking-[0.2em] uppercase mb-3">Reach Us</p>
          <h1 className="font-serif text-5xl lg:text-6xl font-bold">Contact Our Firm</h1>
          <p className="text-gray-300 mt-3 text-lg">Schedule a confidential consultation today.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* CONTACT INFO */}
          <RevealSection className="lg:col-span-1">
            <div className="space-y-8">
              <div>
                <h2 className="font-serif text-2xl font-bold mb-2 gold-line">Get in Touch</h2>
                <p className="text-gray-400 text-sm leading-relaxed mt-6">
                  Contact us to discuss your legal matter. All consultations are strictly confidential.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: Phone,
                    label: 'Phone',
                    value: '(555) 123-4567',
                    sub: 'Available 24/7 for emergencies',
                  },
                  {
                    icon: Mail,
                    label: 'Email',
                    value: 'info@lawofficeofmicheal.com',
                    sub: 'We respond within 24 hours',
                  },
                  {
                    icon: MapPin,
                    label: 'Office',
                    value: '123 Legal Avenue, Suite 400',
                    sub: 'New York, NY 10001',
                  },
                  {
                    icon: Clock,
                    label: 'Hours',
                    value: 'Mon – Fri: 9:00 AM – 6:00 PM',
                    sub: 'Emergency line available 24/7',
                  },
                ].map(({ icon: Icon, label, value, sub }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 border border-gold/40 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon size={16} className="text-gold" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-500 uppercase tracking-wide mb-1">{label}</p>
                      <p className="text-white text-sm font-medium">{value}</p>
                      <p className="text-gray-500 text-xs mt-0.5">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-dark-card border border-dark-border p-6">
                <p className="text-gold text-xs tracking-widest uppercase mb-3">Free Consultation</p>
                <p className="text-gray-300 text-sm leading-relaxed">
                  We offer a complimentary initial consultation for all new clients. There is no obligation — just honest, confidential legal advice.
                </p>
              </div>
            </div>
          </RevealSection>

          {/* FORM */}
          <RevealSection delay={2} className="lg:col-span-2">
            {status === 'success' ? (
              <div className="bg-dark-card border border-dark-border p-12 flex flex-col items-center justify-center text-center min-h-[480px]">
                <div className="w-16 h-16 border border-gold flex items-center justify-center mb-6">
                  <CheckCircle size={32} className="text-gold" />
                </div>
                <h3 className="font-serif text-2xl font-bold mb-4">Message Received</h3>
                <p className="text-gray-400 max-w-sm leading-relaxed mb-8">
                  Thank you for reaching out. One of our attorneys will contact you within one business day to discuss your matter confidentially.
                </p>
                <button
                  onClick={() => setStatus('idle')}
                  className="px-8 py-3 border border-gold text-gold text-sm hover:bg-gold hover:text-dark-DEFAULT transition-all duration-300"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-dark-card border border-dark-border p-8 lg:p-10 space-y-6">
                <div>
                  <h2 className="font-serif text-2xl font-bold mb-2">Request a Consultation</h2>
                  <p className="text-gray-500 text-sm">All information is kept strictly confidential.</p>
                </div>

                {status === 'error' && (
                  <div className="flex items-center gap-3 bg-red-900/20 border border-red-800/40 px-4 py-3 text-red-400 text-sm">
                    <AlertCircle size={16} className="shrink-0" />
                    {errorMsg}
                  </div>
                )}

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-400 uppercase tracking-wide mb-2">
                      Full Name <span className="text-gold">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="John Smith"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 uppercase tracking-wide mb-2">
                      Email Address <span className="text-gold">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="john@example.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-400 uppercase tracking-wide mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="(555) 000-0000"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 uppercase tracking-wide mb-2">
                      Type of Matter
                    </label>
                    <select
                      name="case_type"
                      value={form.case_type}
                      onChange={handleChange}
                      className={`${inputClass} appearance-none`}
                    >
                      <option value="">Select an area</option>
                      <option value="criminal">Criminal Defense</option>
                      <option value="family">Family Law</option>
                      <option value="business">Business Law</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-gray-400 uppercase tracking-wide mb-2">
                    Describe Your Situation <span className="text-gold">*</span>
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    placeholder="Please provide a brief description of your legal matter..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="w-full py-4 bg-gold text-dark-DEFAULT text-sm font-medium tracking-wide hover:bg-gold-light transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                  >
                    {status === 'loading' ? 'Submitting...' : 'Submit Request'}
                  </button>
                  <p className="text-gray-600 text-xs text-center mt-4">
                    By submitting this form, you agree to be contacted regarding your legal matter.
                  </p>
                </div>
              </form>
            )}
          </RevealSection>
        </div>
      </section>
    </main>
  );
}
