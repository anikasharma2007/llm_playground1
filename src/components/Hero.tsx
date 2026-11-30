import React from 'react';
import { Link } from 'react-router-dom';
import { Zap, Globe, Clock } from 'lucide-react';
import NeuralViz from './NeuralViz';

const Hero: React.FC = () => {
  return (
    <section className="bg-secondary-bg py-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center">
        {/* Left text */}
        <div>
          <p className="text-peach-accent font-medium uppercase text-sm mb-2">
            NEXT-GENERATION AI RESEARCH LABORATORY
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-primary-text mb-4">
            Experiment with Frontier Intelligence in Real Time.
          </h1>
          <p className="text-secondary-text mb-6 max-w-lg">
            An intelligent AI developer workbench built for rapid prompt engineering, token-by-token streaming, side-by-side model comparisons, and seamless SDK integration.
          </p>
          <div className="flex space-x-4 mb-6">
            <Link
              to="/playground"
              className="bg-peach-accent text-white px-5 py-2 rounded-md hover:bg-soft-peach transition-colors"
            >
              Open Playground
            </Link>
            <Link
              to="/models"
              className="bg-coral-accent text-white px-5 py-2 rounded-md hover:bg-apricot transition-colors"
            >
              Explore Models
            </Link>
            <Link
              to="/compare"
              className="bg-apricot text-primary-text px-5 py-2 rounded-md hover:bg-soft-peach transition-colors"
            >
              Compare 2 Models
            </Link>
          </div>
          {/* Live status cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <StatusCard title="Inference Grid" status="Operational" icon={<Zap size={20} />} />
            <StatusCard title="Uptime" status="99.99%" icon={<Clock size={20} />} />
            <StatusCard title="Regions" status="US/EU/AP" icon={<Globe size={20} />} />
          </div>
          {/* Statistic cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <StatCard label="Median TTFT" value="18 ms" />
            <StatCard label="Context Window" value="256K" />
            <StatCard label="Stream Velocity" value="190 t/s" />
          </div>
        </div>
        {/* Right visual */}
        <div className="flex justify-center">
          <NeuralViz />
        </div>
      </div>
    </section>
  );
};

interface StatusCardProps {
  title: string;
  status: string;
  icon: React.ReactNode;
}

const StatusCard: React.FC<StatusCardProps> = ({ title, status, icon }) => (
  <div className="flex items-center p-3 bg-white rounded-xl shadow-sm border border-border">
    <div className="mr-3 text-peach-accent">{icon}</div>
    <div>
      <p className="text-sm text-secondary-text">{title}</p>
      <p className="font-medium text-primary-text">{status}</p>
    </div>
  </div>
);

interface StatCardProps {
  label: string;
  value: string;
}

const StatCard: React.FC<StatCardProps> = ({ label, value }) => (
  <div className="p-4 bg-white rounded-xl shadow-sm border border-border text-center">
    <p className="text-sm text-secondary-text mb-1">{label}</p>
    <p className="text-xl font-semibold text-primary-text">{value}</p>
  </div>
);

export default Hero;
