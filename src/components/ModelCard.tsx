import React from 'react';
import { ModelInfo } from '../data/models';
import { Link } from 'react-router-dom';

interface ModelCardProps {
  model: ModelInfo;
}

const ModelCard: React.FC<ModelCardProps> = ({ model }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-border p-4 flex flex-col justify-between h-full">
      <div>
        <h3 className="text-lg font-semibold text-primary-text mb-1">{model.name}</h3>
        <p className="text-sm text-secondary-text mb-2">{model.provider}</p>
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="bg-peach-accent text-white text-xs px-2 py-1 rounded">{model.category}</span>
        </div>
        <ul className="text-sm text-secondary-text space-y-1">
          <li>Context: {model.context}</li>
          <li>Velocity: {model.velocity} t/s</li>
          <li>TTFT: {model.ttft} ms</li>
          <li>MMLU‑Pro: {model.mmlu}</li>
          <li>HumanEval: {model.humaneval}</li>
          <li>Price: {model.price}</li>
        </ul>
      </div>
      <div className="mt-4 flex space-x-2">
        <Link
          to="/playground"
          className="flex-1 bg-peach-accent text-white text-center py-1 rounded hover:bg-soft-peach transition-colors"
          // In a full app this would set the selected model via context or params
        >
          Load in Playground
        </Link>
        <button className="flex-1 bg-corall-accent text-white py-1 rounded hover:bg-apricot transition-colors">
          Compare
        </button>
      </div>
    </div>
  );
};

export default ModelCard;
