const Testimonials = () => {
  const testimonials = [
    {
      quote: 'DermaSense gave me peace of mind. The instant analysis is incredible, and it prompted me to see a doctor for a mole I was worried about.',
      author: '- Sarah J.',
    },
    {
      quote: 'As someone with a family history of skin cancer, this tool is a game-changer. It&apos;s so easy to use and the results are easy to understand.',
      author: '- Mark T.',
    },
    {
      quote: 'A must-have for anyone who is proactive about their health. The technology is impressive and the app is very user-friendly.',
      author: '- Emily R.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          What Our Users Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 p-8 rounded-lg shadow-md">
              <p className="text-gray-600 italic mb-4">&quot;{testimonial.quote}&quot;</p>
              <p className="text-gray-800 font-bold">{testimonial.author}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;