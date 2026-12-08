import React from 'react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <h1 className="text-5xl font-bold mb-12">Privacy Policy</h1>
        <div className="card-glass p-8 space-y-6 text-gray-300">
          <section>
            <h2 className="text-3xl font-bold text-white mb-3">1. Introduction</h2>
            <p>NEET Counselling is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information.</p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-3">2. Information We Collect</h2>
            <p>We collect information you provide in the counselling enquiry form including name, contact details, NEET scores, and educational preferences.</p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-3">3. Use of Information</h2>
            <p>We use your information to provide counselling services, contact you regarding your enquiry, and improve our services.</p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-3">4. Data Security</h2>
            <p>We implement appropriate technical and organizational measures to protect your personal information against unauthorized access.</p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-3">5. Contact Us</h2>
            <p>If you have privacy concerns, please contact us at info@neetcounselling.com or call 9508968186.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
