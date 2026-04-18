import PracticePageLayout from '../components/PracticePageLayout';
import { Page } from '../hooks/useRouter';

interface Props {
  navigate: (page: Page) => void;
}

export default function BusinessLaw({ navigate }: Props) {
  return (
    <PracticePageLayout
      navigate={navigate}
      heroImage="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1920&q=80"
      badge="Business Law"
      title="Business Law"
      subtitle="Strategic legal counsel to protect and grow your business."
      intro="Legal Expertise That Drives Business Success"
      body="Our business law services are designed to support companies at every stage of growth — from early-stage startups to established enterprises navigating complex commercial transactions. We provide proactive legal guidance that helps you operate with confidence, minimize risk, and resolve disputes efficiently. Our goal is to be a trusted legal partner who understands the realities of running a business and delivers solutions that protect your bottom line."
      services={[
        {
          title: 'Contract Law',
          items: ['Contract Drafting', 'Contract Review', 'Negotiation Support', 'Breach of Contract'],
        },
        {
          title: 'Corporate Formation',
          items: ['LLC & Corporation Setup', 'Operating Agreements', 'Partnership Agreements', 'Shareholder Agreements'],
        },
        {
          title: 'Business Disputes',
          items: ['Commercial Litigation', 'Breach of Fiduciary Duty', 'Non-Compete Disputes', 'Trade Secret Claims'],
        },
        {
          title: 'Compliance & Regulatory',
          items: ['Regulatory Compliance', 'Employment Law', 'Industry-Specific Rules', 'Risk Assessment'],
        },
        {
          title: 'Mergers & Acquisitions',
          items: ['Due Diligence', 'Deal Structuring', 'Asset Purchases', 'Post-Closing Disputes'],
        },
        {
          title: 'Startup Legal Support',
          items: ['Founder Agreements', 'Equity & Vesting', 'Investment Documentation', 'IP Protection'],
        },
      ]}
      quote="We deliver legal solutions that allow you to focus on what you do best — growing your business — while we handle the complexities of commercial law with precision and strategic foresight."
      ctaLabel="Get Legal Advice for Your Business"
    />
  );
}
