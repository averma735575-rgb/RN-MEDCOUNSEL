import React from 'react';

export default function TermsConditions() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <h1 className="text-5xl font-bold mb-12">Terms & Conditions</h1>
        <div className="card-glass p-8 space-y-6 text-gray-300">
          <section>
            <h2 className="text-3xl font-bold text-white mb-3">1. Acceptance of Terms</h2>
            <p>By using NEET Counselling website, you agree to these Terms and Conditions.</p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-3">2. Use License</h2>
            <p>Permission is granted to temporarily download one copy of materials from our site for personal, non-commercial viewing only.</p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-3">3. Limitations</h2>
            <p>NEET Counselling makes no guarantees regarding admission results. All information provided is for guidance purposes only.</p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-3">4. Accuracy of Materials</h2>
            <p>The materials on our website are provided as is. We do not warrant the accuracy or completeness of this information.</p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-3">5. Modifications</h2>
            <p>We may revise these terms at any time without notice.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
