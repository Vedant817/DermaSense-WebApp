
const HowItWorks = () => {
  const steps = [
    {
      title: '1. Upload an Image',
      description: 'Select a clear, well-lit photo of the skin lesion you want to analyze.',
    },
    {
      title: '2. AI Analysis',
      description: 'Our AI model processes the image, looking for patterns and indicators of various skin conditions.',
    },
    {
      title: '3. Get Your Results',
      description: 'Receive an instant risk assessment and a recommendation for your next steps.',
    },
  ];

  return (
    <section className="py-20 bg-blue-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          How It Works
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {steps.map((step, index) => (
            <div key={index} className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
