import { Scale, Phone, Mail, MapPin } from 'lucide-react';
import { Page } from '../hooks/useRouter';

interface FooterProps {
  navigate: (page: Page) => void;
}

export default function Footer({ navigate }: FooterProps) {
  return (
    <footer className="bg-black border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 border border-gold flex items-center justify-center">
                <Scale size={18} className="text-gold" />
              </div>
              <span className="font-serif text-gold text-sm tracking-[0.12em] uppercase font-semibold leading-tight">
                Law Office<br />of Micheal
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Trusted legal representation for high-stakes cases. Committed to protecting your rights with precision and relentless advocacy.
            </p>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg mb-5">Practice Areas</h4>
            <ul className="space-y-3">
              {[
                { label: 'Criminal Defense', page: 'criminal' as Page },
                { label: 'Family Law', page: 'family' as Page },
                { label: 'Business Law', page: 'business' as Page },
              ].map(({ label, page }) => (
                <li key={page}>
                  <button
                    onClick={() => navigate(page)}
                    className="text-gray-400 text-sm hover:text-gold transition-colors"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg mb-5">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <Phone size={14} className="text-gold mt-0.5 shrink-0" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <Mail size={14} className="text-gold mt-0.5 shrink-0" />
                <span>info@lawofficeofmicheal.com</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={14} className="text-gold mt-0.5 shrink-0" />
                <span>123 Legal Avenue, Suite 400<br />New York, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-dark-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            &copy; 2026 Law Office of Micheal. All Rights Reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Attorney Advertising. Prior results do not guarantee similar outcomes.
          </p>
        </div>
      </div>
    </footer>
  );
}
