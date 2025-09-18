import Link from "next/link";
import { getSEOTags } from "@/libs/seo";
import config from "@/config";

// CHATGPT PROMPT TO GENERATE YOUR PRIVACY POLICY — replace with your own data 👇

// 1. Go to https://chat.openai.com/
// 2. Copy paste bellow
// 3. Replace the data with your own (if needed)
// 4. Paste the answer from ChatGPT directly in the <pre> tag below

// You are an excellent lawyer.

// I need your help to write a simple privacy policy for my website. Here is some context:
// - Website: https://shipfa.st
// - Name: ShipFast
// - Description: A JavaScript code boilerplate to help entrepreneurs launch their startups faster
// - User data collected: name, email and payment information
// - Non-personal data collection: web cookies
// - Purpose of Data Collection: Order processing
// - Data sharing: we do not share the data with any other parties
// - Children's Privacy: we do not collect any data from children
// - Updates to the Privacy Policy: users will be updated by email
// - Contact information: marc@shipfa.st

// Please write a simple privacy policy for my site. Add the current date.  Do not add or explain your reasoning. Answer:

export const metadata = getSEOTags({
  title: `Privacy Policy | ${config.appName}`,
  canonicalUrlRelative: "/privacy-policy",
});

const PrivacyPolicy = () => {
  return (
    <main className="max-w-xl mx-auto">
      <div className="p-5">
        <Link href="/" className="btn btn-ghost">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            className="w-5 h-5"
          >
            <path
              fillRule="evenodd"
              d="M15 10a.75.75 0 01-.75.75H7.612l2.158 1.96a.75.75 0 11-1.04 1.08l-3.5-3.25a.75.75 0 010-1.08l3.5-3.25a.75.75 0 111.04 1.08L7.612 9.25h6.638A.75.75 0 0115 10z"
              clipRule="evenodd"
            />
          </svg>{" "}
          Back
        </Link>
        <h1 className="text-3xl font-extrabold pb-6">
          Privacy Policy for {config.appName}
        </h1>

        <pre
          className="leading-relaxed whitespace-pre-wrap"
          style={{ fontFamily: "sans-serif" }}
        >
          {`Last Updated: ${new Date().toLocaleDateString()}

Thank you for using Fun Certificate Generator ("we," "us," or "our"). This Privacy Policy explains how we handle your information when you use our certificate generation service.

By using our Service, you agree to this Privacy Policy. If you do not agree, please do not use the Service.

1. Our Privacy-First Approach

Fun Certificate Generator is designed with privacy in mind. We are a STATELESS application, which means:

- We do NOT store your personal information
- We do NOT keep your certificate data
- We do NOT create user accounts
- We do NOT maintain databases of user information

2. Information We Process (But Don't Store)

When you create a certificate, we temporarily process:

- Names (recipient and issuer)
- Certificate titles and reasons
- Email addresses (only for immediate sending)
- Selected dates and languages

IMPORTANT: This information is processed only for immediate certificate generation and email sending. It is NOT stored anywhere after processing.

3. Email Handling

If you choose to send a certificate via email:
- We use this information only to send the certificate
- Email addresses are not stored after sending
- We use Resend as our email service provider
- The recipient's email is used only for the single email transmission

4. Rate Limiting and IP Addresses

To prevent abuse, we implement rate limiting based on IP addresses:
- We temporarily track IP addresses for rate limiting (5 certificates per hour)
- This data is not permanently stored
- No personal information is associated with IP addresses
- Rate limiting data is automatically cleared

5. Data We Do NOT Collect

We do not collect:
- Persistent user accounts
- Personal profiles
- Browsing history
- Location data beyond IP-based rate limiting
- Payment information (service is free)
- Tracking cookies for advertising

6. Third-Party Services

We use:
- Resend for email delivery (they have their own privacy policy)
- No analytics or tracking services
- No advertising networks
- No social media integrations

7. Data Retention

- Certificate data: NOT STORED (deleted immediately after processing)
- Email addresses: NOT STORED (used only for immediate sending)
- Rate limiting data: Automatically expires after 1 hour
- No long-term data retention

8. Your Rights

Since we don't store your data, there's no personal data to:
- Access
- Modify
- Delete
- Port

Your privacy is protected by design through our stateless architecture.

9. Children's Privacy

Our service processes only the information provided for certificate generation. We do not collect personal information from children or anyone else for storage.

10. Security

While we don't store data, we protect the temporary processing of your information through:
- Secure HTTPS connections
- Input sanitization and validation
- Rate limiting to prevent abuse

11. Changes to This Policy

We may update this Privacy Policy. Since we don't store user data, we cannot notify users directly of changes. Please check this page periodically.

12. Contact

For questions about this Privacy Policy, please open an issue on our GitHub repository.

REMEMBER: This service is designed for entertainment only. Certificates have no legal value and should not contain sensitive information.`}
        </pre>
      </div>
    </main>
  );
};

export default PrivacyPolicy;
