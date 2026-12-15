import { createFileRoute } from '@tanstack/react-router';
import { PageHeading, metadata } from '@/components/agency';

export const Route = createFileRoute('/privacy')({
  head: () => metadata({
    title: 'Privacy policy',
    description: 'How Comeasy handles data for its Shopify apps COD Rules and Wholesale Tiers.',
    path: '/privacy',
  }),
  component: PrivacyPolicy,
});

function PrivacyPolicy() {
  return <main id="main" tabIndex={-1}>
    <PageHeading
      label="Last Updated: 15-6-26"
      title="Privacy policy"
      description={'This Privacy Policy describes how [App Name] ("the App", "we", "our", or "us") collects, uses, and protects information when merchants install and use the App.'}
    />
    <div className="container legal-section">
      <article className="prose-legal">
        <h2>Information We Collect</h2>
        <p>To provide the App's functionality, we may collect and process the following information:</p>
        <ul>
          <li>Shopify store information, including store name and store domain.</li>
          <li>App configuration settings created by merchants.</li>
          <li>Product information necessary for rule configuration.</li>
          <li>Customer tags and order information required to evaluate payment method rules.</li>
          <li>Technical information related to App performance, diagnostics, and error monitoring.</li>
        </ul>
        <p>We do not collect or store customer payment card information.</p>

        <h2>How We Use Information</h2>
        <p>We use collected information to:</p>
        <ul>
          <li>Provide and maintain the App's functionality.</li>
          <li>Process payment method visibility and validation rules.</li>
          <li>Improve App performance and reliability.</li>
          <li>Troubleshoot technical issues.</li>
          <li>Provide customer support.</li>
        </ul>

        <h2>Data Storage and Security</h2>
        <p>We implement reasonable security measures designed to protect information from unauthorized access, disclosure, alteration, or destruction.</p>
        <p>While we strive to protect your information, no method of electronic storage or transmission is completely secure, and we cannot guarantee absolute security.</p>

        <h2>Data Sharing</h2>
        <p>We do not sell merchant or customer information.</p>
        <p>Information may be shared only with trusted service providers who assist in operating the App, hosting infrastructure, analytics, monitoring, or support services, and only to the extent necessary to provide the App.</p>
        <p>We may also disclose information when required by law or to comply with legal obligations.</p>

        <h2>Data Retention</h2>
        <p>We retain information only as long as necessary to provide the App and comply with legal obligations.</p>
        <p>Upon uninstalling the App, merchants may request deletion of stored App-related data, subject to legal or operational requirements.</p>

        <h2>Third-Party Services</h2>
        <p>The App may utilize third-party services for hosting, analytics, monitoring, authentication, or support. These services may process information in accordance with their own privacy policies.</p>

        <h2>Merchant Responsibilities</h2>
        <p>Merchants are responsible for reviewing and testing all App configurations before using them in a live store environment.</p>

        <h2>Changes to This Privacy Policy</h2>
        <p>We may update this Privacy Policy from time to time. Updated versions will be posted on this page with a revised "Last Updated" date.</p>

        <h2>Contact Us</h2>
        <p>If you have any questions regarding this Privacy Policy, please contact:</p>
        <p>Email: <a href="mailto:meghanirahul2023.katargam@gmail.com">meghanirahul2023.katargam@gmail.com</a></p>
        <p>Company: comeasy</p>
        <p>Address: varachcha, surat, india 395008</p>

        <h2>Website hosting and analytics</h2>
        <p>Lovable's analytics uses no cookies, stores nothing on the visitor's device, doesn't keep IP addresses and doesn't identify visitors. Lovable collects this data for us. <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">Lovable's privacy policy<span className="sr-only"> (opens in a new tab)</span></a> explains how it handles it.</p>
        <p>It records the pages visited, where visitors came from, their country, browser, operating system and device type, how long they stay, how fast pages load, errors, and which buttons and links visitors click. Detailed data is kept for 90 days and daily summaries for a year.</p>
        <p>We record clicks and other actions for every visitor, unless your browser sends a Global Privacy Control signal.</p>
        <p>We count basic visit statistics for every visitor: pages visited, time on page, page speed and errors. This uses no cookies and doesn't identify you.</p>
        <p>Our hosting provider sets one strictly necessary cookie. It makes sure every page you load comes from the same version of the site. It holds no information about you and expires within 7 days.</p>
        <p>Our site loads the Manrope font from Google Fonts. Google receives your IP address and browser request information when your browser downloads the font files.</p>
        <p>When you send our contact form, FormSubmit processes the information you enter and delivers it to us by email.</p>
      </article>
    </div>
  </main>;
}
