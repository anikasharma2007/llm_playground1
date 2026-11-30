import React from 'react';
import { models } from '../data/models';
import ModelCard from '../components/ModelCard';

const ModelsPage: React.FC = () => {
  return (
    <section className="p-8 bg-secondary-bg min-h-screen">
      <h2 className="text-2xl font-bold text-primary-text mb-6">Model Observatory</h2>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {models.map((model) => (
          <ModelCard key={model.id} model={model} />
        ))}
      </div>
    </section>
  );
};

export default ModelsPage;
