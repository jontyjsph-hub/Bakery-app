import { Award, Heart, Users, Clock } from 'lucide-react';

export default function AboutPage() {
  const team = [
    {
      name: 'Emma Thompson',
      role: 'Head Baker & Founder',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'With 20 years of baking experience, Emma founded Sweet Haven to share her passion.',
    },
    {
      name: 'James Rodriguez',
      role: 'Pastry Chef',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Trained in Paris, James brings authentic French pastry techniques to our kitchen.',
    },
    {
      name: 'Sophie Chen',
      role: 'Cake Designer',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Sophie creates stunning custom cakes that are true works of edible art.',
    },
    {
      name: 'Michael Davis',
      role: 'Bread Master',
      image: 'https://images.pexels.com/photos/1516680/pexels-photo-1516680.jpeg?auto=compress&cs=tinysrgb&w=400',
      bio: 'Michael specializes in artisan breads using traditional sourdough methods.',
    },
  ];

  const awards = [
    { year: '2023', title: 'Best Bakery Award', organization: 'City Food Awards' },
    { year: '2022', title: 'Excellence in Pastry', organization: 'National Bakers Guild' },
    { year: '2021', title: 'Community Choice Award', organization: 'Local Business Alliance' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-r from-amber-900 to-amber-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Our Story</h1>
          <p className="text-xl text-amber-100">
            Baking happiness since 1995
          </p>
        </div>
      </div>

      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Our bakery"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div>
              <h2 className="text-4xl font-bold text-gray-800 mb-6">
                A Legacy of Flavor
              </h2>
              <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                Sweet Haven Bakery was founded in 1995 by Emma Thompson, who turned her grandmother's
                cherished recipes into a beloved community gathering place. What started as a small
                neighborhood bakery has grown into a destination for those seeking exceptional quality
                and authentic flavor.
              </p>
              <p className="text-gray-600 text-lg mb-4 leading-relaxed">
                Every morning, our team of passionate bakers arrives before dawn to prepare fresh
                bread, pastries, and cakes using traditional methods and the finest ingredients.
                We believe in doing things the right way, not the fast way.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Today, we're proud to serve thousands of customers who have made us part of their
                most important celebrations and everyday moments. Thank you for being part of our story.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart size={40} className="text-amber-900" />
              </div>
              <h3 className="text-3xl font-bold text-amber-900 mb-2">29+</h3>
              <p className="text-gray-600">Years of Excellence</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users size={40} className="text-amber-900" />
              </div>
              <h3 className="text-3xl font-bold text-amber-900 mb-2">50K+</h3>
              <p className="text-gray-600">Happy Customers</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award size={40} className="text-amber-900" />
              </div>
              <h3 className="text-3xl font-bold text-amber-900 mb-2">15+</h3>
              <p className="text-gray-600">Awards Won</p>
            </div>
            <div className="text-center">
              <div className="bg-amber-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock size={40} className="text-amber-900" />
              </div>
              <h3 className="text-3xl font-bold text-amber-900 mb-2">Daily</h3>
              <p className="text-gray-600">Fresh Baked</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600">
              The talented bakers behind your favorite treats
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <div
                key={member.name}
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all hover:-translate-y-2 overflow-hidden"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-64 object-cover"
                />
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">
                    {member.name}
                  </h3>
                  <p className="text-amber-700 font-semibold mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-800 mb-4">Awards & Recognition</h2>
            <p className="text-xl text-gray-600">
              Honored to be recognized for our commitment to excellence
            </p>
          </div>

          <div className="space-y-6">
            {awards.map((award) => (
              <div
                key={`${award.year}-${award.title}`}
                className="bg-gradient-to-r from-amber-50 to-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center gap-6"
              >
                <div className="bg-amber-900 text-white w-20 h-20 rounded-full flex items-center justify-center flex-shrink-0">
                  <Award size={32} />
                </div>
                <div>
                  <div className="text-amber-700 font-bold text-sm mb-1">{award.year}</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-1">{award.title}</h3>
                  <p className="text-gray-600">{award.organization}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-amber-50 to-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-amber-900 mb-3">Quality First</h3>
              <p className="text-gray-600">
                We never compromise on ingredients or methods. Every product is made with care.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-amber-900 mb-3">Community</h3>
              <p className="text-gray-600">
                We're more than a bakery. We're a gathering place where memories are made.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg">
              <h3 className="text-xl font-bold text-amber-900 mb-3">Sustainability</h3>
              <p className="text-gray-600">
                We source locally when possible and minimize waste in everything we do.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
