import Link from 'next/link';
import LegalPageLayout from '../../components/LegalPageLayout';
import { SITE_HOST } from '../../../lib/site';

export const metadata = {
  title: 'Privacy Policy',
  description: 'Civora privacy policy - How we collect, use, and protect your personal information.',
};

export default function PrivacyPolicy() {
  return (
    <LegalPageLayout title="Privacy Policy" lastUpdated="December 24, 2026">
      <section>
        <h2>1. Introduction</h2>
        <p>
          Welcome to Civora ("we," "our," or "us"). We are committed to protecting your personal
          information and your right to privacy. This Privacy Policy explains how we collect, use,
          disclose, and safeguard your information when you visit our website {SITE_HOST}.
        </p>
      </section>

      <section>
        <h2>2. Information We Collect</h2>
        <p>We may collect the following types of information:</p>
        <ul>
          <li>
            <strong>Personal Data:</strong> When you contact us or use our services, we may collect
            your name, email address, and any other information you choose to provide.
          </li>
          <li>
            <strong>Usage Data:</strong> We automatically collect information about how you access
            and use our website, including your IP address, browser type, pages visited, time spent
            on pages, and other diagnostic data.
          </li>
          <li>
            <strong>Cookies and Tracking:</strong> We use cookies and similar tracking technologies
            to track activity on our website and store certain information.
          </li>
          <li>
            <strong>Analytics and forms:</strong> On {SITE_HOST} we use Google Analytics with IP
            anonymization. Messages and newsletter sign-ups are delivered to us by Formspree.
          </li>
          <li>
            <strong>Saved scholarships:</strong> The scholarships you save are stored only in your
            own browser (local storage) and are never sent to us.
          </li>
        </ul>
      </section>

      <section>
        <h2>3. How We Use Your Information</h2>
        <p>We use the collected information for the following purposes:</p>
        <ul>
          <li>To provide, maintain, and improve our services</li>
          <li>To respond to your inquiries and provide customer support</li>
          <li>To send you updates, newsletters, and marketing communications (with your consent)</li>
          <li>To monitor and analyze usage and trends to improve user experience</li>
          <li>To detect, prevent, and address technical issues and security threats</li>
          <li>To comply with legal obligations</li>
        </ul>
      </section>

      <section>
        <h2>4. Data Sharing and Disclosure</h2>
        <p>
          We do not sell, trade, or rent your personal information to third parties. We may share
          your information in the following circumstances:
        </p>
        <ul>
          <li>
            <strong>Service Providers:</strong> We may share information with third-party service
            providers who perform services on our behalf (e.g., analytics, hosting, email delivery).
          </li>
          <li>
            <strong>Legal Requirements:</strong> We may disclose information if required by law or
            in response to valid legal requests.
          </li>
          <li>
            <strong>Business Transfers:</strong> In the event of a merger, acquisition, or sale of
            assets, your information may be transferred.
          </li>
        </ul>
      </section>

      <section>
        <h2>5. Data Retention</h2>
        <p>
          We retain your personal information only for as long as necessary to fulfill the purposes
          outlined in this Privacy Policy, unless a longer retention period is required or permitted
          by law.
        </p>
      </section>

      <section>
        <h2>6. Your Rights</h2>
        <p>Depending on your location, you may have the following rights regarding your personal data:</p>
        <ul>
          <li>The right to access, update, or delete your information</li>
          <li>The right to rectification of inaccurate data</li>
          <li>The right to object to or restrict processing</li>
          <li>The right to data portability</li>
          <li>The right to withdraw consent</li>
        </ul>
        <p>
          To exercise these rights, please contact us at the email address provided below.
        </p>
      </section>

      <section>
        <h2>7. Security</h2>
        <p>
          We implement appropriate technical and organizational security measures to protect your
          personal information. However, no method of transmission over the internet or electronic
          storage is 100% secure, and we cannot guarantee absolute security.
        </p>
      </section>

      <section>
        <h2>8. Third-Party Links</h2>
        <p>
          Our website may contain links to third-party websites. We are not responsible for the
          privacy practices or content of these external sites. We encourage you to review their
          privacy policies.
        </p>
      </section>

      <section>
        <h2>9. Children's Privacy</h2>
        <p>
          Our services are not directed to individuals under the age of 13. We do not knowingly
          collect personal information from children under 13. If we become aware that we have
          collected such information, we will take steps to delete it.
        </p>
      </section>

      <section>
        <h2>
          10. Changes to This Privacy Policy
        </h2>
        <p>
          We may update this Privacy Policy from time to time. We will notify you of any changes by
          posting the new Privacy Policy on this page and updating the "Last updated" date. We
          encourage you to review this Privacy Policy periodically.
        </p>
      </section>

      <section>
        <h2>11. Contact Us</h2>
        <p>
          If you have any questions or concerns about this Privacy Policy, please use our{' '}
          <Link href="/contact">contact form</Link>.
        </p>
      </section>

      <div>
        <p>
          This privacy policy is effective as of the date stated above and applies to all users of
          {SITE_HOST}. By using our website, you consent to the terms of this Privacy Policy.
        </p>
      </div>
    </LegalPageLayout>
  );
}
