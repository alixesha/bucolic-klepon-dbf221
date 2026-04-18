import PracticePageLayout from '../components/PracticePageLayout';
import { Page } from '../hooks/useRouter';

interface Props {
  navigate: (page: Page) => void;
}

export default function CriminalDefense({ navigate }: Props) {
  return (
    <PracticePageLayout
      navigate={navigate}
      heroImage="https://images.unsplash.com/photo-1575505586569-646b2ca898fc?auto=format&fit=crop&w=1920&q=80"
      badge="Criminal Law"
      title="Criminal Defense"
      subtitle="Aggressive, strategic defense when your freedom is on the line."
      intro="We Fight to Protect Your Freedom and Future"
      body="At the Law Office of Micheal, we provide aggressive and strategic defense for individuals facing serious criminal charges. Our firm understands the high stakes involved in criminal litigation, and we are committed to protecting your rights at every stage of the legal process. We approach each case with a tailored defense strategy designed to achieve the best possible outcome — whether through dismissal, acquittal, or a favorable plea agreement."
      services={[
        {
          title: 'DUI & Traffic Offenses',
          items: ['DUI & DWI Defense', 'Reckless Driving', 'License Suspension', 'Repeat Offenses'],
        },
        {
          title: 'Drug Crimes',
          items: ['Possession Charges', 'Distribution & Trafficking', 'Manufacturing', 'Federal Drug Charges'],
        },
        {
          title: 'Violent Crimes',
          items: ['Assault & Battery', 'Robbery & Burglary', 'Homicide Defense', 'Weapons Charges'],
        },
        {
          title: 'Federal Criminal Defense',
          items: ['Federal Investigations', 'Grand Jury Representation', 'Federal Court Litigation', 'Appeals'],
        },
        {
          title: 'White Collar Crimes',
          items: ['Fraud & Embezzlement', 'Money Laundering', 'Tax Crimes', 'Securities Fraud'],
        },
        {
          title: 'Juvenile Defense',
          items: ['Juvenile Court Proceedings', 'Record Expungement', 'Diversion Programs', 'Appeals'],
        },
      ]}
      quote="Our attorneys bring years of courtroom experience and a deep understanding of criminal law to build an ironclad defense strategy for every client we represent."
      ctaLabel="Request Criminal Defense Consultation"
    />
  );
}
