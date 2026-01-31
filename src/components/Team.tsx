import nishanImg from '../assets/nishan.jpg';
import rishavImg from '../assets/rishav.jpg';
import rushabImg from '../assets/rushab.jpeg'; 
import anishImg from '../assets/anish.jpg';
import { MapPin } from 'lucide-react';

const teamMembers = [
  {
    name: 'Nishan Paudel',
    role: 'Co-Founder / PM',
    location: 'Sarlahi',
    image: nishanImg,
    quote: 'Orchestrating the chaos of creativity into deliverables.',
    description: 'The glue that holds the team together, ensuring every gossip turns into a actionable plan.'
  },
  {
    name: 'Rishav Chapagain',
    role: 'MERN Expert',
    location: 'Bhaktapur',
    image: rishavImg,
    quote: 'Full stack, full shade.',
    description: 'Crafting pixel-perfect interfaces and robust backends from the heart of Bhaktapur.'
  },
  {
    name: 'Rushab Risal',
    role: '.Net Expert',
    location: 'Lalitpur',
    image: rushabImg,
    quote: 'Enterprise grade gossips.',
    description: 'Bringing the power of .NET to our Chautari conversations with enterprise-level precision.'
  },
  {
    name: 'Anish Kumar Neupane',
    role: 'Ruby on Rails Expert',
    location: 'Parbat',
    image: anishImg,
    quote: 'Gems from the mountains.',
    description: 'Shipping features as fast as the mountain winds of Parbat with Ruby on Rails.'
  },
];

export default function Team() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-base text-primary-600 font-semibold tracking-wide uppercase">Our Squad</h2>
          <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
            Meet the Chautari Tech Team
          </p>
          <p className="mt-4 max-w-2xl text-xl text-gray-500 mx-auto">
            From different corners of Nepal, united by code and conversations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
          {teamMembers.map((member) => (
            <div key={member.name} className="group relative flex flex-col items-center text-center">
              <div className="relative w-48 h-48 mb-6">
                <div className="absolute inset-0 bg-primary-200 rounded-full transform translate-x-3 translate-y-3 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300"></div>
                <img
                  src={member.image}
                  alt={member.name}
                  className={`relative w-full h-full object-cover rounded-full border-4 border-white shadow-lg group-hover:scale-105 transition-transform duration-300 z-10 ${member.name === 'Anish Kumar Neupane' ? 'object-[center_20%]' : 'object-top'}`}
                />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
              <p className="text-primary-600 font-medium mb-1">{member.role}</p>
              
              <div className="flex items-center text-gray-500 text-sm mb-3">
                <MapPin className="w-4 h-4 mr-1" />
                {member.location}
              </div>

              <p className="mt-2 text-gray-600 italic text-sm mb-4">"{member.quote}"</p>
              <p className="text-sm text-gray-500 leading-relaxed px-4">
                {member.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
