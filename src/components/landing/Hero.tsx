
import Link from 'next/link';

const Hero = () => {
  return (
    <section className="bg-blue-50 text-center py-20">
      <div className="container mx-auto px-6">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Intelligent Skin Cancer Detection
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Leverage the power of AI to analyze skin lesions and get instant risk assessment.
        </p>
        <Link href="/register" className="bg-blue-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-600">
          Analyze Your First Image
        </Link>
      </div>
    </section>
  );
};

export default Hero;
