import { FileText } from 'lucide-react';
import NavbarAlt from '@/components/NavbarAlt';

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-base-100">
      <NavbarAlt />
      <div className="max-w-4xl mx-auto px-6 py-8">
        
        {/* Header */}
        <div className="mb-8">
          
          <div className="flex items-center gap-3 mb-2">
            <FileText className="w-8 h-8 text-primary" />
            <h1 className="text-3xl font-bold">Terms of Service</h1>
          </div>
          <p className="text-sm opacity-60">
            Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
          </p>
        </div>

        {/* Content */}
        <div className="prose prose-sm max-w-none space-y-6">
          
          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">1. Acceptance of Terms</h2>
            <p>
              Welcome to The 30 Club! These Terms of Service ("Terms") govern your access to and use of 
              The 30 Club app, website, and services (collectively, the "Service"). By creating an account 
              or using the Service, you agree to be bound by these Terms.
            </p>
            <p>
              If you do not agree to these Terms, please do not use the Service.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">2. Description of Service</h2>
            <p>
              The 30 Club is a plant diversity tracking application that helps users monitor and improve 
              their diet by tracking the variety of plant-based foods consumed each week. The Service includes:
            </p>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li>Plant logging and tracking functionality</li>
              <li>Weekly scoring and progress statistics</li>
              <li>Social features (leagues, challenges, leaderboards)</li>
              <li>Achievement system and gamification</li>
            </ul>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">3. User Accounts</h2>
            
            <h3 className="text-lg font-medium mt-4 mb-2">3.1 Eligibility</h3>
            <p>
              You must be at least 13 years old to use the Service. If you are under 18, you must have 
              your parent or guardian's permission to use the Service.
            </p>

            <h3 className="text-lg font-medium mt-4 mb-2">3.2 Account Security</h3>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li>You are responsible for maintaining the confidentiality of your account credentials</li>
              <li>You are responsible for all activities that occur under your account</li>
              <li>You must notify us immediately of any unauthorized use of your account</li>
              <li>We reserve the right to terminate accounts that violate these Terms</li>
            </ul>

            <h3 className="text-lg font-medium mt-4 mb-2">3.3 Account Limits</h3>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li>One account per person</li>
              <li>Do not create accounts for automated bots or scrapers</li>
              <li>Do not sell, transfer, or share your account</li>
            </ul>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">4. Acceptable Use Policy</h2>
            <p>You agree NOT to use the Service to:</p>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li>Violate any applicable laws or regulations</li>
              <li>Infringe on the intellectual property rights of others</li>
              <li>Transmit any harmful code, viruses, or malicious software</li>
              <li>Harass, abuse, or harm other users</li>
              <li>Impersonate any person or entity</li>
              <li>Spam or abuse the logging system (e.g., logging fake plants)</li>
              <li>Attempt to gain unauthorized access to the Service or other users' accounts</li>
              <li>Reverse engineer, decompile, or disassemble any part of the Service</li>
              <li>Use automated means to access the Service without permission</li>
              <li>Interfere with or disrupt the Service or servers</li>
            </ul>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">5. User Content</h2>
            
            <h3 className="text-lg font-medium mt-4 mb-2">5.1 Ownership</h3>
            <p>
              You retain all rights to your plant logs and any content you create in the Service ("User Content"). 
              However, by using the Service, you grant us a worldwide, non-exclusive, royalty-free license to:
            </p>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li>Store and process your User Content to provide the Service</li>
              <li>Display your User Content to other users (e.g., in leaderboards, leagues)</li>
              <li>Use anonymized, aggregated data for analytics and research</li>
            </ul>

            <h3 className="text-lg font-medium mt-4 mb-2">5.2 Responsibility</h3>
            <p>
              You are solely responsible for the accuracy of your User Content. We do not verify the 
              accuracy of plant logs and are not responsible for any dietary or health outcomes.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">6. Intellectual Property</h2>
            <p>
              The Service, including its design, features, text, graphics, logos, and software, is owned 
              by The 30 Club and protected by copyright, trademark, and other intellectual property laws.
            </p>
            <p className="mt-3">
              You may not copy, modify, distribute, or create derivative works based on the Service 
              without our express written permission.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">7. Pro Features and Payments</h2>
            <p>
              Some features may require a paid subscription or one-time purchase ("Pro Features"). 
              When Pro Features are available:
            </p>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li>Payments are processed through secure third-party payment providers</li>
              <li>All fees are non-refundable unless required by law</li>
              <li>We reserve the right to change pricing with 30 days' notice</li>
              <li>Pro access is tied to your account and non-transferable</li>
            </ul>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">8. Termination</h2>
            
            <h3 className="text-lg font-medium mt-4 mb-2">8.1 By You</h3>
            <p>
              You may terminate your account at any time by using the "Delete Account" feature in your 
              Profile settings. Deletion is permanent and irreversible.
            </p>

            <h3 className="text-lg font-medium mt-4 mb-2">8.2 By Us</h3>
            <p>
              We reserve the right to suspend or terminate your account if you violate these Terms, 
              engage in fraudulent activity, or for any other reason at our sole discretion.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">9. Disclaimers</h2>
            
            <h3 className="text-lg font-medium mt-4 mb-2">9.1 No Medical Advice</h3>
            <p className="font-semibold">
              THE SERVICE IS FOR INFORMATIONAL AND TRACKING PURPOSES ONLY. IT IS NOT MEDICAL ADVICE.
            </p>
            <p className="mt-2">
              The Service is not intended to diagnose, treat, cure, or prevent any disease. Always 
              consult a qualified healthcare professional before making dietary changes.
            </p>

            <h3 className="text-lg font-medium mt-4 mb-2">9.2 "As Is" Service</h3>
            <p>
              THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, 
              EXPRESS OR IMPLIED. We do not guarantee that:
            </p>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li>The Service will be uninterrupted or error-free</li>
              <li>Defects will be corrected</li>
              <li>The Service is free from viruses or harmful components</li>
              <li>Results from using the Service will be accurate or reliable</li>
            </ul>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">10. Limitation of Liability</h2>
            <p className="font-semibold uppercase">
              TO THE MAXIMUM EXTENT PERMITTED BY LAW:
            </p>
            <ul className="list-disc list-inside space-y-1 opacity-80 mt-2">
              <li>
                WE ARE NOT LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE 
                DAMAGES ARISING FROM YOUR USE OF THE SERVICE
              </li>
              <li>
                OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID US IN THE PAST 12 MONTHS 
                (OR £100 IF YOU HAVEN'T PAID ANYTHING)
              </li>
              <li>
                WE ARE NOT LIABLE FOR DAMAGES CAUSED BY YOUR FAILURE TO KEEP YOUR ACCOUNT SECURE
              </li>
              <li>
                WE ARE NOT LIABLE FOR ANY HEALTH OUTCOMES RELATED TO YOUR USE OF THE SERVICE
              </li>
            </ul>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">11. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless The 30 Club from any claims, damages, losses, 
              liabilities, and expenses (including legal fees) arising from:
            </p>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li>Your use of the Service</li>
              <li>Your violation of these Terms</li>
              <li>Your violation of any rights of another party</li>
              <li>Your User Content</li>
            </ul>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">12. Changes to Terms</h2>
            <p>
              We may update these Terms from time to time. We will notify you of material changes by:
            </p>
            <ul className="list-disc list-inside space-y-1 opacity-80">
              <li>Posting the updated Terms in the app</li>
              <li>Updating the "Last updated" date</li>
              <li>Sending you an email notification (for significant changes)</li>
            </ul>
            <p className="mt-3">
              Your continued use of the Service after changes are posted constitutes acceptance of the 
              updated Terms.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">13. Governing Law and Disputes</h2>
            <p>
              These Terms are governed by the laws of England and Wales. Any disputes will be resolved 
              in the courts of England and Wales.
            </p>
            <p className="mt-3">
              For EU residents: Nothing in these Terms affects your statutory rights as a consumer under 
              EU law.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">14. Severability</h2>
            <p>
              If any provision of these Terms is found to be unenforceable, the remaining provisions 
              will remain in full effect.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">15. Entire Agreement</h2>
            <p>
              These Terms, together with our Privacy Policy, constitute the entire agreement between 
              you and The 30 Club regarding the Service.
            </p>
          </section>

          <section className="card bg-base-200 p-6">
            <h2 className="text-xl font-semibold mb-3">16. Contact Us</h2>
            <p>
              If you have any questions about these Terms, please contact us:
            </p>
            <div className="mt-3 space-y-1">
              <p><strong>Email:</strong> <a href="mailto:support@the30club.com" className="link">support@the30club.com</a></p>
              <p><strong>Service Provider:</strong> The 30 Club</p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}