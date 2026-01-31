import { ArrowRight } from 'lucide-react';

const projects = [
  {
    title: 'Project Alpha',
    description: 'A revolutionary new way to handle daily tasks, born from a Sunday afternoon chat.',
    tech: ['React', 'Node.js', 'MongoDB'],
  },
  {
    title: 'Chautari Connect',
    description: 'Connecting local communities through a digital platform.',
    tech: ['Flutter', 'Firebase'],
  },
  {
    title: 'Green Innovation',
    description: 'Sustainable tech solutions for a better tomorrow.',
    tech: ['IoT', 'Python'],
  },
];

export default function Works() {
  return (
    <section id="works" className="py-16 bg-primary-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-primary-600 font-semibold tracking-wide uppercase">Our Works</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            What We've Built
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.title} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col">
              <div className="p-8 flex-1">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tech.map((t) => (
                    <span key={t} className="px-3 py-1 bg-primary-100 text-primary-800 rounded-full text-xs font-medium">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="px-8 py-4 bg-gray-50 border-t border-gray-100">
                <a href="#" className="flex items-center text-primary-600 hover:text-primary-700 font-medium">
                  View Details <ArrowRight className="ml-2 w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
