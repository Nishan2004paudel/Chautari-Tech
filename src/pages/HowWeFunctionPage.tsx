import { MessageSquare, Lightbulb, Code, Rocket, RefreshCw } from 'lucide-react';

const steps = [
  {
    icon: MessageSquare,
    title: 'Conversation',
    description: 'Every project starts with a genuine conversation. We listen to understand your vision, challenges, and goals, just like we did under the Chautari.',
    color: 'bg-blue-100 text-blue-600',
  },
  {
    icon: Lightbulb,
    title: 'Ideation',
    description: 'We brainstorm together, mixing your domain expertise with our technical know-how. The best ideas emerge when diverse perspectives collide.',
    color: 'bg-yellow-100 text-yellow-600',
  },
  {
    icon: Code,
    title: 'Development',
    description: 'Our team of experts brings ideas to life using modern technologies like MERN, .NET, and Ruby on Rails, choosing the best stack for your needs.',
    color: 'bg-primary-100 text-primary-600',
  },
  {
    icon: Rocket,
    title: 'Delivery',
    description: 'We ship fast without compromising quality. Regular updates keep you in the loop, ensuring the final product exceeds expectations.',
    color: 'bg-purple-100 text-purple-600',
  },
  {
    icon: RefreshCw,
    title: 'Iteration',
    description: 'We believe in continuous improvement. Post-launch support and iterations ensure your product evolves with your users.',
    color: 'bg-pink-100 text-pink-600',
  },
];

const values = [
  {
    title: 'Transparency',
    description: 'No corporate jargon. We communicate clearly and honestly at every step.',
  },
  {
    title: 'Collaboration',
    description: 'We work with you, not just for you. Your input shapes the outcome.',
  },
  {
    title: 'Quality',
    description: 'We take pride in our craft. Every line of code is written with care.',
  },
  {
    title: 'Innovation',
    description: 'We stay curious and embrace new technologies to deliver cutting-edge solutions.',
  },
];

export default function HowWeFunctionPage() {
  return (
    <div className="pt-16">
      {/* Hero */}
      <section className="py-16 bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            How We <span className="text-primary-600">Function</span>
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-500">
            From casual conversations to shipped products, here's how we turn ideas into reality.
          </p>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-16">Our Process</h2>
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary-100"></div>
            
            <div className="space-y-12">
              {steps.map((step, index) => (
                <div key={step.title} className={`relative lg:flex items-center ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}>
                  <div className="lg:w-1/2 lg:pr-8 lg:pl-8">
                    <div className={`bg-white p-8 rounded-2xl shadow-lg ${index % 2 === 0 ? 'lg:mr-8' : 'lg:ml-8'}`}>
                      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full ${step.color} mb-4`}>
                        <step.icon className="w-6 h-6" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                      <p className="text-gray-600">{step.description}</p>
                    </div>
                  </div>
                  {/* Center dot */}
                  <div className="hidden lg:flex absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-primary-600 rounded-full items-center justify-center text-white font-bold text-sm">
                    {index + 1}
                  </div>
                  <div className="lg:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-gray-900 text-center mb-4">Our Values</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
            The principles that guide every conversation and every line of code.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-extrabold text-gray-900 mb-4">Ready to Start a Conversation?</h2>
          <p className="text-xl text-gray-600 mb-8">
            Let's grab a virtual tea and discuss how we can bring your ideas to life.
          </p>
          <a
            href="/#contact"
            className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition-colors"
          >
            Contact Us
          </a>
        </div>
      </section>
    </div>
  );
}
