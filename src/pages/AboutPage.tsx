import Team from '../components/Team';
import { TreeDeciduous, Coffee, Users, Lightbulb, Calendar, Rocket, Code } from 'lucide-react';

const timelineEvents = [
  {
    year: '2024',
    title: 'The Spark',
    description: 'The idea of a startup was born during a casual conversation under the Chautari. Four friends dreaming big.',
    icon: Lightbulb,
  },
  {
    year: '2025',
    title: 'Chautari Tech Launched',
    description: 'We officially started Chautari Tech, bringing together our diverse skills in MERN, .NET, and Ruby on Rails.',
    icon: Rocket,
  },
  {
    year: '2026',
    title: 'Building & Growing',
    description: 'Now actively working on exciting projects, turning conversations into real-world solutions for our clients.',
    icon: Code,
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Our Story - Full Screen Hero */}
      <section className="min-h-screen flex items-center bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
            <div>
              <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl mb-8">Our Story</h1>
              <p className="text-lg text-gray-600 mb-4">
                It all started under a <strong className="text-primary-600">Chautari</strong>, the traditional resting place where travelers gather to share stories and find shade.
              </p>
              <p className="text-lg text-gray-600 mb-4">
                We were four students, taking a break from our studies, sharing gossips, dreams, and crazy ideas. One conversation led to another, and before we knew it, we were sketching out solutions to real-world problems on napkins.
              </p>
              <p className="text-lg text-gray-600">
                That casual afternoon chat became the foundation of Chautari Tech, a startup built on friendship, diverse skills, and the belief that the best innovations come from honest conversations.
              </p>
            </div>
            <div className="mt-10 lg:mt-0 grid grid-cols-2 gap-6">
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg border border-primary-100">
                <TreeDeciduous className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900">Born Under a Tree</h3>
                <p className="text-sm text-gray-600 mt-2">Where ideas found their roots</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg border border-primary-100">
                <Coffee className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900">Fueled by Tea</h3>
                <p className="text-sm text-gray-600 mt-2">Countless cups, countless ideas</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg border border-primary-100">
                <Users className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900">4 Founders</h3>
                <p className="text-sm text-gray-600 mt-2">Different skills, one mission</p>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 text-center shadow-lg border border-primary-100">
                <Lightbulb className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <h3 className="font-bold text-gray-900">Infinite Ideas</h3>
                <p className="text-sm text-gray-600 mt-2">From gossips to innovation</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-base text-primary-600 font-semibold tracking-wide uppercase">Our Journey</h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              From Idea to Reality
            </p>
          </div>

          <div className="relative">
            {/* Timeline line */}
            <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-primary-200"></div>

            <div className="space-y-12">
              {timelineEvents.map((event, index) => (
                <div key={event.year} className={`relative md:flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  <div className="md:w-1/2 md:pr-8 md:pl-8">
                    <div className={`bg-white p-8 rounded-2xl shadow-lg ${index % 2 === 0 ? 'md:mr-8' : 'md:ml-8'}`}>
                      <div className="flex items-center mb-4">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-600 mr-4">
                          <event.icon className="w-6 h-6" />
                        </div>
                        <span className="text-3xl font-bold text-primary-600">{event.year}</span>
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
                      <p className="text-gray-600">{event.description}</p>
                    </div>
                  </div>
                  {/* Center dot */}
                  <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary-600 rounded-full items-center justify-center">
                    <Calendar className="w-3 h-3 text-white" />
                  </div>
                  <div className="md:w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <Team />
    </div>
  );
}
