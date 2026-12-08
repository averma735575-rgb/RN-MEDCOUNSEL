import React from 'react';

export default function Disclaimer() {
  return (
    <div className="min-h-screen py-16">
      <div className="max-w-4xl mx-auto px-4 md:px-8">
        <h1 className="text-5xl font-bold mb-12">Disclaimer</h1>
        <div className="card-glass p-8 space-y-6 text-gray-300">
          <section>
            <h2 className="text-3xl font-bold text-white mb-3">Medical Education Counselling Disclaimer</h2>
            <p>NEET Counselling provides counselling services and college information based on historical data and available information.</p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-3">No Admission Guarantee</h2>
            <p>We do NOT guarantee admission to any college. Admission is determined by official counselling authorities and depends on official rules, seat availability, and eligibility criteria.</p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-3">College Predictions</h2>
            <p>College predictions are indicative estimates only. Actual cutoffs and seat availability may vary significantly from predictions.</p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-3">Fee Information</h2>
            <p>Fee information provided is based on previous year data. Colleges may change fees as per official notifications. Please verify with the college directly.</p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-3">Information Accuracy</h2>
            <p>While we strive for accuracy, information may change without notice. We recommend verifying critical information with official sources.</p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-3">Personal Responsibility</h2>
            <p>You are responsible for your decisions based on information received. Counselling is advisory in nature only.</p>
          </section>

          <section>
            <h2 className="text-3xl font-bold text-white mb-3">Limitation of Liability</h2>
            <p>NEET Counselling shall not be liable for any direct, indirect, or consequential damages arising from your use of our services or information.</p>
          </section>
        </div>
      </div>
    </div>
  );
}
