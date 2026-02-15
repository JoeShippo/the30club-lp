import Link from "next/link";
import { ArrowLeft, Shield } from 'lucide-react';
import NavbarAlt from "@/components/NavbarAlt";


export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-base-100">
      <NavbarAlt />
      <div className="max-w-4xl mx-auto px-6 py-8">
        
        {/* Header */}
        <div className="mb-8">
          
          <div className="flex items-center gap-3 mb-2">
            <Shield className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold">Privacy Policy</h1>
          </div>
          <p className="text-sm opacity-60">
            Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-sm max-w-none space-y-6">
          
          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">1. Introduction</h2>
            <p>
              Welcome to The 30 Club ("we", "us", or "our"). We are committed to protecting your personal 
              information and your right to privacy. This Privacy Policy explains what information we collect, 
              how we use it, and what rights you have in relation to it.
            </p>
            <p>
              By using our app, you agree to the collection and use of information in accordance with this policy.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">2. Information We Collect</h2>
            
            <h3 className="text-lg font-medium mt-4 mb-2">2.1 Information You Provide Directly</h3>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li><strong>Account Information:</strong> Email address, display name (optional), avatar selection</li>
              <li><strong>Plant Logs:</strong> Records of plants you've consumed, timestamps, weekly summaries</li>
              <li><strong>Social Features:</strong> League memberships, challenge participation, invite codes</li>
            </ul>

            <h3 className="text-lg font-medium mt-4 mb-2">2.2 Automatically Collected Information</h3>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li><strong>Usage Data:</strong> Pages visited, features used, time spent in app (via Posthog)</li>
              <li><strong>Device Information:</strong> Browser type, operating system, screen resolution</li>
              <li><strong>Error Reports:</strong> Technical logs when the app crashes (via Sentry)</li>
              <li><strong>Analytics:</strong> Anonymous usage patterns to improve the app (can be opted out)</li>
            </ul>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">3. How We Use Your Information</h2>
            <p>We use the information we collect to:</p>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li>Provide and maintain the core app functionality</li>
              <li>Calculate your weekly plant diversity scores and statistics</li>
              <li>Enable social features (leagues, challenges, leaderboards)</li>
              <li>Send important service notifications</li>
              <li>Improve app performance and fix bugs</li>
              <li>Understand how users interact with the app to make it better</li>
              <li>Prevent abuse and ensure platform security</li>
            </ul>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">4. Data Storage and Security</h2>
            <p>
              Your data is stored securely using Google Firebase (EU region). We implement appropriate 
              technical and organizational security measures including:
            </p>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li>Encryption in transit (HTTPS/TLS)</li>
              <li>Encryption at rest</li>
              <li>Firestore security rules to prevent unauthorized access</li>
              <li>Regular security updates and monitoring</li>
            </ul>
            <p className="mt-3">
              While we strive to protect your personal information, no method of transmission over the 
              internet is 100% secure. We cannot guarantee absolute security.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">5. Third-Party Services</h2>
            <p>We use the following third-party services that may collect information:</p>
            
            <div className="space-y-3 mt-3">
              <div>
                <strong>Google Firebase</strong> (Database & Authentication)
                <br />
                <span className="text-sm opacity-70">
                  Privacy Policy: <a href="https://firebase.google.com/support/privacy" className="link">firebase.google.com/support/privacy</a>
                </span>
              </div>
              
              <div>
                <strong>Posthog</strong> (Analytics - Optional)
                <br />
                <span className="text-sm opacity-70">
                  Privacy Policy: <a href="https://posthog.com/privacy" className="link">posthog.com/privacy</a>
                  <br />
                  You can opt out in Profile → Privacy Settings
                </span>
              </div>
              
              <div>
                <strong>Sentry</strong> (Error Tracking)
                <br />
                <span className="text-sm opacity-70">
                  Privacy Policy: <a href="https://sentry.io/privacy/" className="link">sentry.io/privacy</a>
                  <br />
                  Only captures technical error data, no personal content
                </span>
              </div>
            </div>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">6. Your Rights (GDPR & UK Data Protection)</h2>
            <p>Under GDPR and UK data protection law, you have the following rights:</p>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li><strong>Right to Access:</strong> Request a copy of your personal data</li>
              <li><strong>Right to Rectification:</strong> Correct inaccurate data</li>
              <li><strong>Right to Erasure:</strong> Delete your account and all data (Profile → Delete Account)</li>
              <li><strong>Right to Restriction:</strong> Limit how we use your data</li>
              <li><strong>Right to Portability:</strong> Export your data in a structured format</li>
              <li><strong>Right to Object:</strong> Object to certain data processing (e.g., analytics)</li>
              <li><strong>Right to Withdraw Consent:</strong> Opt out of analytics at any time</li>
            </ul>
            <p className="mt-3">
              To exercise these rights, contact us at privacy@the30club.com or use the account 
              deletion feature in your Profile settings.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">7. Data Retention</h2>
            <p>We retain your data as follows:</p>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li><strong>Account Data:</strong> Until you delete your account</li>
              <li><strong>Plant Logs:</strong> Until you delete your account</li>
              <li><strong>Analytics:</strong> Anonymized data retained for up to 2 years</li>
              <li><strong>Error Logs:</strong> Retained for up to 90 days</li>
            </ul>
            <p className="mt-3">
              When you delete your account, all personal data is permanently removed within 30 days.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">8. Children's Privacy</h2>
            <p>
              Our service is not intended for children under the age of 13. We do not knowingly collect 
              personal information from children under 13. If you are a parent or guardian and believe 
              your child has provided us with personal information, please contact us so we can delete it.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">9. International Data Transfers</h2>
            <p>
              Your data is primarily stored in the EU region (via Firebase). If you access the app from 
              outside the EU, your information may be transferred to and processed in the EU. We ensure 
              appropriate safeguards are in place for such transfers in compliance with GDPR.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">10. Cookies and Local Storage</h2>
            <p>
              We use browser local storage (not cookies) to:
            </p>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li>Keep you logged in</li>
              <li>Remember your analytics preferences</li>
              <li>Store rate limiting information</li>
              <li>Cache app data for offline use</li>
            </ul>
            <p className="mt-3">
              You can clear local storage through your browser settings, but this will log you out.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">11. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. We will notify you of any significant 
              changes by posting a notice in the app or sending you an email. Your continued use of the 
              app after changes are posted constitutes acceptance of the updated policy.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">12. Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, want to exercise your rights, 
              or have privacy concerns, please contact us:
            </p>
            <div className="mt-3 space-y-1">
              <p><strong>Email:</strong> <a href="mailto:privacy@the30club.com" className="link">privacy@the30club.com</a></p>
              <p><strong>Data Controller:</strong> The 30 Club</p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}