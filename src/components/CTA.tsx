import { Link } from 'react-router-dom';
import { Quote, ArrowRight, Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Chautari Tech turned our vague idea into a fully functional product. Their communication was exceptional throughout.",
    author: "Rajesh Sharma",
    role: "CEO, TechVenture Nepal",
    rating: 5,
  },
  {
    quote: "Working with them felt like collaborating with friends who truly cared about our success.",
    author: "Priya Adhikari",
    role: "Founder, LocalMart",
    rating: 5,
  },
];

export default function CTA() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-700 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-40 h-40 bg-white rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-60 h-60 bg-white rounded-full translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left side - CTA */}
          <div className="text-center lg:text-left mb-12 lg:mb-0">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Ready to Build Something Amazing?
            </h2>
            <p className="mt-4 text-xl text-primary-100">
              Let's turn your ideas into reality. Start a conversation with us today.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-xl text-primary-700 bg-white hover:bg-primary-50 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Get in Touch
                <ArrowRight className="ml-2 w-5 h-5" />
              </Link>
              <Link
                to="/how-we-function"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-xl text-white border-2 border-white/30 hover:bg-white/10 transition-all duration-300"
              >
                Learn Our Process
              </Link>
            </div>
          </div>

          {/* Right side - Testimonials */}
          <div className="space-y-6">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <Quote className="w-8 h-8 text-primary-200" />
                  <div className="flex gap-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-white text-lg mb-4">"{testimonial.quote}"</p>
                <div>
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-primary-200 text-sm">{testimonial.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
