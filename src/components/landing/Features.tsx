
import { ShieldCheck, Zap, BrainCircuit } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <ShieldCheck className="w-12 h-12 text-blue-500" />,
      title: 'Accurate Analysis',
      description: 'Our AI model is trained on thousands of images to provide a reliable risk assessment of skin lesions.',
    },
    {
      icon: <Zap className="w-12 h-12 text-blue-500" />,
      title: 'Instant Results',
      description: 'Get immediate feedback on your uploaded images, helping you make informed decisions quickly.',
    },
    {
      icon: <BrainCircuit className="w-12 h-12 text-blue-500" />,
      title: 'Advanced AI',
      description: 'We use a state-of-the-art deep learning model to ensure the highest accuracy in our predictions.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          Why Choose DermaSense?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="flex justify-center mb-4">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
