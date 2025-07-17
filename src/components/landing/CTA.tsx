
import Link from 'next/link';

const CTA = () => {
  return (
    <section className="bg-blue-500 text-white text-center py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl font-bold mb-4">
          Ready to Take Control of Your Skin Health?
        </h2>
        <p className="text-xl mb-8">
          Join thousands of users who are using AI to monitor their skin and make informed decisions.
        </p>
        <Link href="/register" className="bg-white text-blue-500 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100">
          Sign Up for Free
        </Link>
      </div>
    </section>
  );
};

export default CTA;
