import React from 'react';

const stepPairs = [
  [
    {
      number: '1',
      title: 'Discovery & Strategy',
      description:
        'We begin by understanding your vision, target audience, and objectives. Through deep research, we build a strategy that forms the foundation of your product.',
    },
    {
      number: '2',
      title: 'Planning & Architecture',
      description:
        'With your goals in mind, we create intuitive structures and scalable plans to shape the technical foundation of your solution.',
    },
  ],
  [
    {
      number: '3',
      title: 'Creative Design',
      description:
        'Our UI/UX team crafts engaging, branded experiences that are both functional and beautiful — tailored to your audience.',
    },
    {
      number: '4',
      title: 'Development',
      description:
        'We bring the designs to life using clean, efficient, scalable code that works seamlessly across all devices.',
    },
  ],
  [
    {
      number: '5',
      title: 'Quality Assurance',
      description:
        'Every feature is tested rigorously — functionality, speed, and security — to guarantee reliability before launch.',
    },
    {
      number: '6',
      title: 'Launch & Optimization',
      description:
        'Once live, we monitor, support, and continuously improve to make sure your product stays fast, secure, and effective.',
    },
  ],
];

const ProcessSteps: React.FC = () => {
  return (
    <section className="w-full">
      {/* Section Title */}
      <h2 className="text-center text-3xl sm:text-4xl font-extrabold py-16 uppercase text-white bg-gray-900 tracking-wide">
        How We Bring Your Vision to Life
      </h2>

      {stepPairs.map((pair, index) => {
        const isEven = index % 2 === 0;

        const diagonalClip = isEven
          ? 'polygon(0% 100%, 100% 10%, 100% 100%)'
          : 'polygon(0 0, 0% 100%, 100% 90%)';

        // Left side alignment:
        // Step 3 (index 1) bottom-left, else top-left
        const leftItemAlignment =
          index === 1 ? 'items-end justify-start mt-auto' : 'items-start justify-start mt-8';

        // Right side alignment and text color:
        // Step 4 (index 1) top-right, black text
        // Others bottom-right, white text
        const rightItemClasses =
          index === 1
            ? 'items-start justify-start mt-8 text-black'
            : 'items-end justify-end mb-8 text-white';

        const rightNumberColor = index === 1 ? 'text-blue-500' : 'text-blue-300';

        return (
          <div key={index} className="relative h-[500px] overflow-hidden">
            {/* Background Layers */}
            <div className="absolute inset-0 bg-white z-0" />
            <div
              className="absolute inset-0 z-0"
              style={{
                clipPath: diagonalClip,
                backgroundColor: '#003366',
              }}
            />

            {/* Content */}
            <div className="relative z-10 flex flex-col md:flex-row w-full h-full">
              {/* Left Step */}
              <div
                className={`w-full md:w-1/2 px-6 sm:px-12 py-8 flex flex-col ${
                  index === 1 ? 'text-white' : 'text-black'
                } ${leftItemAlignment}`}
              >
                <div className="max-w-md">
                  <div className="text-4xl font-bold text-blue-500 mb-4">{pair[0].number}</div>
                  <h4 className="text-2xl font-semibold mb-3">{pair[0].title}</h4>
                  <p className="text-lg leading-relaxed opacity-90">{pair[0].description}</p>
                </div>
              </div>

              {/* Right Step */}
              <div className={`w-full md:w-1/2 px-6 sm:px-12 py-8 flex flex-col ${rightItemClasses}`}>
                <div className="max-w-md text-right">
                  <div className={`text-4xl font-bold mb-4 ${rightNumberColor}`}>
                    {pair[1].number}
                  </div>
                  <h4 className="text-2xl font-semibold mb-3">{pair[1].title}</h4>
                  <p className="text-lg leading-relaxed opacity-90">{pair[1].description}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
};

export default ProcessSteps;
