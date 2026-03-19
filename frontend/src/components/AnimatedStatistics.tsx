import React from 'react';
import CountUp from 'react-countup';
import { useInView } from 'react-intersection-observer';

// Handle CJS/ESM interop for react-countup
const CountUpComponent = (CountUp as any).default || CountUp;

interface StatItemProps {
  end: number;
  suffix?: string;
  label: string;
}

const StatItem: React.FC<StatItemProps> = ({ end, suffix = "", label }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div ref={ref} className="text-center p-8 bg-white rounded-2xl shadow-xl hover:-translate-y-2 transition-transform duration-300">
      <div className="text-4xl md:text-5xl font-extrabold text-secondary-dark mb-2 font-heading">
        {inView ? <CountUpComponent end={end} duration={2.5} /> : 0}
        {suffix}
      </div>
      <div className="text-gray-500 font-semibold uppercase tracking-wider text-sm">{label}</div>
      <div className="w-10 h-1 bg-primary mx-auto mt-4"></div>
    </div>
  );
};

const AnimatedStatistics = () => {
  const stats = [
    { end: 250, suffix: "+", label: "Completed Projects" },
    { end: 15, suffix: " Years", label: "Experience" },
    { end: 120, suffix: "+", label: "Expert Workers" },
    { end: 98, suffix: "%", label: "Client Satisfaction" },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {stats.map((stat, index) => (
        <StatItem key={index} {...stat} />
      ))}
    </div>
  );
};

export default AnimatedStatistics;
