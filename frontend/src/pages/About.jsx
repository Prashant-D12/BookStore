import { BookOpen, Users, Award, Target } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4">About BookStore</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We are passionate about connecting readers with the perfect books. Our mission is to make reading accessible to everyone.
          </p>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <Target className="w-12 h-12 text-blue-600 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To provide a seamless, secure, and enjoyable platform for book lovers to buy and sell books. We aim to foster a community of readers and support local authors.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-md">
            <Award className="w-12 h-12 text-blue-600 mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              To become the leading online bookstore in Nepal, known for our vast collection, competitive prices, and exceptional customer service.
            </p>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-blue-600 rounded-3xl p-12 text-white mb-20">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <BookOpen className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Vast Collection</h3>
              <p className="text-blue-100">Over 10,000 titles across all genres.</p>
            </div>
            <div className="text-center">
              <Users className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Community Driven</h3>
              <p className="text-blue-100">Buy and sell books with fellow readers.</p>
            </div>
            <div className="text-center">
              <Award className="w-12 h-12 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Quality Guaranteed</h3>
              <p className="text-blue-100">Every book is verified for quality.</p>
            </div>
          </div>
        </div>

        {/* Team */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900">Meet Our Team</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {['Rochak', 'Prashant', 'Kailash', 'Manoj'].map((name, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="w-24 h-24 bg-blue-100 rounded-full mx-auto mb-4 flex items-center justify-center text-3xl font-bold text-blue-600">
                {name.charAt(0)}
              </div>
              <h3 className="text-lg font-bold text-gray-900">{name}</h3>
              <p className="text-gray-500 text-sm">
                {index < 3 ? 'Frontend Developer' : 'Backend Developer'}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;