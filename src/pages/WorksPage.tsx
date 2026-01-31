import Works from '../components/Works';

export default function WorksPage() {
  return (
    <div className="pt-16">
      {/* Hero Section for Works */}
      <section className="py-16 bg-gradient-to-b from-primary-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Our <span className="text-primary-600">Works</span>
          </h1>
          <p className="mt-6 max-w-3xl mx-auto text-xl text-gray-500">
            From conversations to code. Here's what we've been building.
          </p>
        </div>
      </section>

      {/* Works Section */}
      <Works />
    </div>
  );
}
