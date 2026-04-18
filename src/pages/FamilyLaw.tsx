import PracticePageLayout from '../components/PracticePageLayout';
import { Page } from '../hooks/useRouter';

interface Props {
  navigate: (page: Page) => void;
}

export default function FamilyLaw({ navigate }: Props) {
  return (
    <PracticePageLayout
      navigate={navigate}
      heroImage="https://images.unsplash.com/photo-1491013516836-7db643ee125a?auto=format&fit=crop&w=1920&q=80"
      badge="Family Law"
      title="Family Law"
      subtitle="Compassionate representation through life's most difficult transitions."
      intro="Protecting Your Family's Future With Care and Precision"
      body="Family law matters require sensitivity, discretion, and a strong legal strategy. At our firm, we provide compassionate yet assertive representation to protect your interests and your family's future. Whether you are navigating a complex divorce, fighting for custody of your children, or addressing financial disputes, our experienced attorneys guide you through each step with clarity, care, and the highest level of legal expertise."
      services={[
        {
          title: 'Divorce & Separation',
          items: ['Contested Divorce', 'Uncontested Divorce', 'Legal Separation', 'High-Asset Divorce'],
        },
        {
          title: 'Child Custody',
          items: ['Sole & Joint Custody', 'Visitation Rights', 'Parenting Plans', 'Custody Modifications'],
        },
        {
          title: 'Child Support',
          items: ['Support Calculations', 'Enforcement Actions', 'Modification Requests', 'Back Support'],
        },
        {
          title: 'Property Division',
          items: ['Marital Asset Division', 'Business Valuation', 'Real Estate', 'Retirement Accounts'],
        },
        {
          title: 'Alimony & Spousal Support',
          items: ['Temporary Support', 'Permanent Alimony', 'Modification', 'Enforcement'],
        },
        {
          title: 'Protective Orders',
          items: ['Domestic Violence', 'Restraining Orders', 'Emergency Hearings', 'Post-Judgment Relief'],
        },
      ]}
      quote="We combine legal expertise with genuine empathy, ensuring your rights are protected while minimizing the emotional toll that family legal matters can take on you and your children."
      ctaLabel="Speak to a Family Law Attorney"
    />
  );
}
