import Contact from '../components/Contact';
import { Clock, MessageCircle, Zap } from 'lucide-react';

const reasons = [
  {
    icon: MessageCircle,
    title: 'We Listen First',
    description: 'Every great project starts with understanding. We take time to hear your vision.',
  },
  {
    icon: Zap,
    title: 'Quick Response',
    description: 'We typically respond within 24 hours. Your time matters to us.',
  },
  {
    icon: Clock,
    title: 'Flexible Scheduling',
    description: 'Whether it is a quick call or a detailed meeting, we work around your schedule.',
  },
];

export default function ContactPage() {
  return (
    <div className="pt-16">
      {/* Hero Section for Contact */}
      <section className="py-16 bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Contact <span className="text-primary-600">Us</span>
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-500">
            Ready to start a conversation? We would love to hear from you.
          </p>
        </div>
      </section>

      {/* Why Contact Us Section */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {reasons.map((reason) => (
              <div key={reason.title} className="text-center p-6">
                <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-100 text-primary-600 mb-4">
                  <reason.icon className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{reason.title}</h3>
                <p className="text-gray-600">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <Contact />

      {/* FAQ Section */}
      <section className="py-16 bg-primary-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-gray-900">Frequently Asked Questions</h2>
            <p className="mt-4 text-lg text-gray-600">Quick answers to common questions</p>
          </div>
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-2">How long does a typical project take?</h3>
              <p className="text-gray-600">It depends on scope, but most projects range from 4-12 weeks. We will give you a realistic timeline after our initial conversation.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-2">What is your pricing model?</h3>
              <p className="text-gray-600">We offer both fixed-price and hourly engagements depending on project requirements. We are transparent about costs from day one.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Do you provide ongoing support?</h3>
              <p className="text-gray-600">Absolutely! We offer maintenance packages and are always here to help your product grow and evolve.</p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-sm">
              <h3 className="text-lg font-bold text-gray-900 mb-2">Can we meet in person?</h3>
              <p className="text-gray-600">If you are in Nepal, we would love to grab a tea! Otherwise, video calls work great for us.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
