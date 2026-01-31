import { MessageCircle, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-primary-100"></div>
      
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      <div className="absolute -bottom-8 left-20 w-72 h-72 bg-primary-100 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Badge */}
          <div className="flex justify-center mb-8">
            <span className="inline-flex items-center px-4 py-2 rounded-full text-sm font-semibold bg-white/80 backdrop-blur-sm text-primary-800 shadow-lg border border-primary-100">
              <MessageCircle className="w-4 h-4 mr-2" />
              Born from conversations
              <Sparkles className="w-4 h-4 ml-2 text-yellow-500" />
            </span>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl tracking-tight font-extrabold text-gray-900 sm:text-6xl md:text-7xl">
            <span className="block">Building the future</span>
            <span className="block mt-2">under the <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-400">Chautari</span></span>
          </h1>

          {/* Subheading */}
          <p className="mt-8 max-w-2xl mx-auto text-lg md:text-xl text-gray-600 leading-relaxed">
            It all started with <strong>four students</strong>, a shaded spot, and endless gossips. 
            From casual chats to <strong>innovative solutions</strong>, Chautari Tech bridges ideas with reality.
          </p>

          {/* CTA Buttons */}
          <div className="mt-12 flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to="/about"
              className="group inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-xl text-white bg-gradient-to-r from-primary-600 to-primary-500 hover:from-primary-700 hover:to-primary-600 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5"
            >
              Meet the Team
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-xl text-primary-700 bg-white hover:bg-primary-50 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-0.5 border border-primary-100"
            >
              Get in Touch
            </Link>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">4</div>
              <div className="text-sm text-gray-600">Founders</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">∞</div>
              <div className="text-sm text-gray-600">Ideas</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">1</div>
              <div className="text-sm text-gray-600">Mission</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary-600">0</div>
              <div className="text-sm text-gray-600">Limits</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
