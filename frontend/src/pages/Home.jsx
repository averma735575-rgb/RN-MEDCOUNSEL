import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Zap, Users, TrendingUp, Award } from 'lucide-react';

export default function Home() {
  const services = [
    {
      icon: <Zap className="w-12 h-12" />,
      title: 'NEET UG Counselling',
      description: 'Guidance for MBBS, BDS, BAMS, BHMS, BUMS and other eligible medical courses.',
    },
    {
      icon: <TrendingUp className="w-12 h-12" />,
      title: 'NEET PG Counselling',
      description: 'Guidance for MD, MS, DNB and relevant postgraduate medical admission pathways.',
    },
    {
      icon: <Award className="w-12 h-12" />,
      title: 'College Predictor',
      description: 'Identify colleges according to your rank, score, category, budget, and preferences.',
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Fee Comparison',
      description: 'Compare tuition fees, hostel fees, and total estimated expenses across colleges.',
    },
  ];

  const faqs = [
    { q: 'What is NEET counselling?', a: 'NEET counselling is the process of guiding medical students through college selection based on their rank and preferences.' },
    { q: 'How can I choose a medical college based on my rank?', a: 'Our experts analyze your NEET rank, category, budget and preferences to suggest suitable colleges.' },
    { q: 'Can I get MBBS with my NEET score?', a: 'Eligibility depends on your NEET score, rank, and category. Our counsellors will assess your chances.' },
    { q: 'What is the difference between All India Quota and State Quota?', a: 'AIQ seats are filled nationally, while State Quota seats are reserved for residents of that state.' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="pt-16 pb-20 md:pt-24 md:pb-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple via-navy to-blue opacity-20" />
        <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-6">
              <p className="text-gold font-bold text-lg mb-4">🏥 RN MedCounsel</p>
              <p className="text-gold italic text-sm mb-6 font-semibold">Right Guidance. Right College. Right Future.</p>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Turn Your NEET Dreams Into Medical College <span className="gradient-text">Reality</span>
              </h1>
              <p className="text-xl text-gray-300 mb-8">
                Personalized NEET counselling to help you choose the right medical college based on your rank, score, category, preferences, and budget.
              </p>
              <div className="bg-gradient-accent bg-opacity-10 border border-gold border-opacity-30 rounded-lg p-6 mb-8">
                <p className="text-lg text-gold font-semibold">Your Rank. Your Budget. Your Best College.</p>
              </div>
              <div className="flex gap-4 flex-wrap">
                <Link to="/counselling" className="btn-primary flex items-center gap-2">
                  Get Free Counselling <ChevronRight size={20} />
                </Link>
                <Link to="/colleges" className="btn-outline">
                  Explore Colleges
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="hidden md:block"
            >
              <div className="bg-gradient-dark rounded-2xl p-8 card-glass h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl font-bold gradient-text mb-4">🎓</div>
                  <p className="text-gray-300">Premium Medical College Guidance</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-16 md:py-20 bg-dark-navy border-t border-gold border-opacity-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Our Counselling?</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { title: 'Personalized Guidance', desc: 'Tailored for your unique profile' },
              { title: 'College Comparison', desc: 'Analyze fees and rankings' },
              { title: 'Rank-Based Help', desc: 'College suggestions based on AIR' },
              { title: 'Expert Support', desc: 'Direct counsellor assistance' },
            ].map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="card-glass p-6"
              >
                <h3 className="font-bold mb-2">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Our Services</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="card-glass p-8 hover:border-gold border-2 border-gold border-opacity-10 transition"
              >
                <div className="text-gold mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold mb-3">{service.title}</h3>
                <p className="text-gray-300 mb-6">{service.description}</p>
                <div className="flex gap-3">
                  <button className="text-gold hover:text-gold flex items-center gap-2 text-sm font-semibold">
                    Learn More <ChevronRight size={16} />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-20 bg-dark-navy border-t border-gold border-opacity-20">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { num: '1', title: 'Submit Details', desc: 'Share your NEET score and preferences' },
              { num: '2', title: 'Discuss Profile', desc: 'Talk about your rank, category & budget' },
              { num: '3', title: 'Get Suggestions', desc: 'Receive personalized college recommendations' },
              { num: '4', title: 'Get Guidance', desc: 'Counselling and admission assistance' },
            ].map((step, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-gold bg-opacity-20 border-2 border-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl font-bold text-gold">{step.num}</span>
                </div>
                <h3 className="font-bold mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 md:px-8 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Choose Your College?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Get personalized guidance from our expert counsellors. Submit your details and receive a consultation call.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link to="/counselling" className="btn-primary">
              Submit Free Enquiry
            </Link>
            <Link to="/predictor" className="btn-secondary">
              Try College Predictor
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-20 bg-dark-navy border-t border-gold border-opacity-20">
        <div className="max-w-4xl mx-auto px-4 md:px-8">
          <h2 className="text-4xl font-bold text-center mb-12">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, idx) => (
              <motion.details
                key={idx}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: idx * 0.05 }}
                className="card-glass p-6 cursor-pointer"
              >
                <summary className="font-semibold flex items-center gap-2">
                  <span>{faq.q}</span>
                  <ChevronRight size={20} className="ml-auto" />
                </summary>
                <p className="text-gray-400 mt-4">{faq.a}</p>
              </motion.details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
