import type { Metadata } from 'next';

import '../legal.css';
import { LegalPage, type Clause } from '@/components/legal/LegalPage';
import { LEGAL } from '@/lib/legal';

/* The client's /privacy-policy/ page, verbatim, including its Disclaimer. */

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How we collect, use, and protect your personal and health-related data.',
  robots: { index: false, follow: false },
};

const PrivacyMail = () => <a href={`mailto:${LEGAL.privacyEmail}`}>{LEGAL.privacyEmail}</a>;

const CLAUSES: Clause[] = [
  {
    id: 'information-we-collect',
    heading: 'Information We Collect',
    body: (
      <>
        <p>We may collect:</p>
        <ul>
          <li>
            <b>Personal Data:</b> Full name, age, gender, email, contact number, address.
          </li>
          <li>
            <b>Health Information:</b> Medical history, current health conditions, lab reports,
            diet preferences, weight, height, BMI, etc.
          </li>
          <li>
            <b>Payment Details:</b> Transaction information for our services (we do not store
            credit/debit card details).
          </li>
          <li>
            <b>Technical Data:</b> IP address, device type, browser, usage data (via cookies).
          </li>
        </ul>
      </>
    ),
  },
  {
    id: 'use-of-information',
    heading: 'Use of Information',
    body: (
      <>
        <p>Your data may be used to:</p>
        <ul>
          <li>Deliver personalized diet and lifestyle services.</li>
          <li>Schedule and manage appointments and consultations.</li>
          <li>Send educational content, follow-up communications, and wellness offers.</li>
          <li>Improve our services and platform experience.</li>
          <li>Comply with legal obligations.</li>
        </ul>
      </>
    ),
  },
  {
    id: 'childrens-privacy',
    heading: 'Children’s Privacy',
    body: (
      <>
        <p>For individuals under the age of 18, parental or guardian consent is required for:</p>
        <ul>
          <li>Health consultations</li>
          <li>Any collection, use, or processing of personal or health-related data</li>
        </ul>
        <p>We do not knowingly collect data from minors without proper consent.</p>
      </>
    ),
  },
  {
    id: 'data-sharing-and-security',
    heading: 'Data Sharing and Security',
    body: (
      <ul>
        <li>We do not sell or share your data with third parties without consent.</li>
        <li>
          Data may be shared with third-party vendors (e.g., payment gateways, cloud services)
          strictly for service fulfillment.
        </li>
        <li>We implement encryption and secure storage protocols to safeguard your information.</li>
      </ul>
    ),
  },
  {
    id: 'cookies',
    heading: 'Cookies',
    body: (
      <>
        <p>We use cookies to:</p>
        <ul>
          <li>Enhance user experience</li>
          <li>Analyze website traffic</li>
          <li>Store user preferences</li>
        </ul>
        <p>You can disable cookies via your browser settings.</p>
      </>
    ),
  },
  {
    id: 'your-rights',
    heading: 'Your Rights',
    body: (
      <>
        <p>You can request to:</p>
        <ul>
          <li>Access, update, or delete your personal data</li>
          <li>Withdraw consent for data usage</li>
          <li>Ask how your data is used</li>
        </ul>
        <p>
          Email your requests to: <PrivacyMail />
        </p>
      </>
    ),
  },
  {
    id: 'disclaimer',
    heading: 'Disclaimer',
    body: (
      <>
        <p>
          All content, services, and programs offered by Nutracy Lifestyle by Dr. Rohini Patil
          are designed for wellness, nutrition education, and lifestyle improvement. They do not
          replace medical treatment or professional healthcare.
        </p>
        <h3>1. Medical Disclaimer</h3>
        <ul>
          <li>Our services and guidance do not constitute medical advice or treatment.</li>
          <li>
            Please consult a certified medical professional before making any significant changes
            to your diet, medication, or health plan.
          </li>
        </ul>
        <h3>2. Results May Vary</h3>
        <p>
          Outcomes may differ based on individual body type, health condition, and adherence to
          guidance. We do not guarantee specific results.
        </p>
        <h3>3. No Refund Policy</h3>
        <p>
          Due to the personalized nature of our consultations and services, we do not offer
          refunds once payment is made and services have been initiated.
        </p>
        <h3>4. Content Accuracy</h3>
        <p>
          We strive to keep all published content accurate and up to date. However, we do not
          guarantee completeness or reliability of all material and reserve the right to update
          it at any time.
        </p>
        <h3>5. Third-Party Links</h3>
        <p>
          Our website and platforms may include links to external resources. We are not
          responsible for the privacy practices or content of these sites.
        </p>
      </>
    ),
  },
  {
    id: 'contact-information',
    heading: 'Contact Information',
    body: (
      <>
        <p>For questions or concerns related to this Privacy Policy or Disclaimer:</p>
        <ul>
          <li>
            Email: <PrivacyMail />
          </li>
          <li>
            Phone: <a href="tel:+918956126097">{LEGAL.privacyPhone}</a>
          </li>
          <li>Website: www.nutracylifestyle.com</li>
        </ul>
      </>
    ),
  },
];

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="Privacy Policy"
      title={
        <>
          Privacy <em>Policy</em>
        </>
      }
      lede={
        <p>
          At Nutracy Lifestyle by Dr. Rohini Patil, your privacy is extremely important to us.
          This Privacy Policy outlines how we collect, use, and protect your personal and
          health-related data.
        </p>
      }
      clauses={CLAUSES}
      close={{
        heading: (
          <>
            Questions about <em>your data?</em>
          </>
        ),
        body: (
          <>
            Email your requests to: <PrivacyMail />
          </>
        ),
      }}
    />
  );
}
