import { Helmet } from "react-helmet-async";
import { pages, SITE_NAME } from "../seo.js";
import "../static/css/privacy-policy.css";

const PrivacyPolicy = () => {
  const { title, description, canonical } = pages.privacyPolicy;

  return (
    <div className="privacy-policy-page">
      <Helmet>
        <title>{title}</title>
        <meta name="description" content={description} />
        <link rel="canonical" href={canonical} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content={SITE_NAME} />
      </Helmet>

      <div className="privacy-policy-banner">
        <h1>Privacy Policy</h1>
        <p>How we collect, use, and protect your personal information.</p>
      </div>

      <div className="privacy-policy-content">
        <div className="privacy-policy-section">
          <p>
            At New Family Solutions, we are committed to protecting the privacy
            and confidentiality of the personal information you share with us.
            Supporting children and families requires a strong foundation of
            trust, and we take reasonable steps to ensure your information is
            handled respectfully and securely.
          </p>
          <p>
            We understand that families may share sensitive personal and
            developmental information, and we treat this information with care
            and confidentiality.
          </p>
          <p>
            This Privacy Policy outlines how we collect, use, store, and protect
            personal information in accordance with applicable privacy
            legislation, including Alberta&rsquo;s PIPA and, where applicable,
            federal privacy requirements.
          </p>
        </div>

        <div className="privacy-policy-section">
          <h2>Information We Collect</h2>
          <p>
            We may collect personal information that is necessary to provide
            services and communicate with families. This may include:
          </p>
          <ul>
            <li>Parent or guardian contact information</li>
            <li>Child and family information relevant to services</li>
            <li>Referral and intake information</li>
            <li>Assessment, progress, and service-related documentation</li>
            <li>
              Communication records, including emails, phone calls, and forms
              submitted through our website
            </li>
          </ul>
          <p>
            We collect only the information reasonably necessary to support
            service delivery and coordination.
          </p>
        </div>

        <div className="privacy-policy-section">
          <h2>How Information Is Used</h2>
          <p>Personal information may be used to:</p>
          <ul>
            <li>Coordinate and deliver services</li>
            <li>Develop and monitor goals and support plans</li>
            <li>
              Communicate with parents, caregivers, clinicians, FSCD, and other
              approved professionals
            </li>
            <li>Prepare required documentation and reports</li>
            <li>Respond to inquiries or referrals</li>
            <li>Maintain internal records and administrative processes</li>
          </ul>
        </div>

        <div className="privacy-policy-section">
          <h2>Consent and Information Sharing</h2>
          <p>
            We share personal information only as necessary to support your
            child&rsquo;s services and with appropriate consent, unless
            otherwise permitted or required by law.
          </p>
          <p>Information may be shared with:</p>
          <ul>
            <li>Members of your child&rsquo;s service team</li>
            <li>Family Support for Children with Disabilities (FSCD)</li>
            <li>
              Other professionals or agencies involved in your child&rsquo;s
              care, when authorized
            </li>
          </ul>
        </div>

        <div className="privacy-policy-section">
          <h2>Website and Contact Forms</h2>
          <p>
            When you complete a contact form on our website, we may collect
            information such as your name, phone number, email address, and
            details you choose to provide. This information is used only to
            respond to your inquiry and communicate about services.
          </p>
          <p>
            Our website may also collect limited non-identifying technical
            information, such as browser type or website usage data, to help
            improve website performance and user experience.
          </p>
        </div>

        <div className="privacy-policy-section">
          <h2>Protection of Information</h2>
          <p>
            We take reasonable administrative and technical measures to protect
            personal information from unauthorized access, loss, misuse, or
            disclosure.
          </p>
          <p>
            Access to personal information is limited to individuals who require
            it to provide services or carry out their professional
            responsibilities.
          </p>
        </div>

        <div className="privacy-policy-section">
          <h2>Access and Corrections</h2>
          <p>
            You may request access to your personal information or ask for
            corrections if information is inaccurate or incomplete, subject to
            any legal limitations.
          </p>
        </div>

        <div className="privacy-policy-section">
          <h2>Contact Us</h2>
          <p>
            If you have questions about this Privacy Policy or how your
            information is collected, used, or protected, please contact:
          </p>
          <div className="privacy-policy-contact">
            <p>New Family Solutions</p>
            <p>587-735-1713</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
