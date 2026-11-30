import React, { useState } from 'react';
import { Select, Slider, Switch } from '@headlessui/react'; // using simple components, you may replace with your UI library
import { ChevronDownIcon } from '@heroicons/react/20/solid';
import { models } from '../data/models';

// Prompt presets defined locally for simplicity
const presets = [
  { label: 'Explain Transformer Architecture', prompt: 'Explain the Transformer architecture in detail.' },
  { label: 'FlashAttention Optimization', prompt: 'Describe how FlashAttention improves transformer efficiency.' },
  { label: 'Async Rust Web Scraper', prompt: 'Provide an async Rust example for a web scraper.' },
  { label: 'Distributed Rate Limiter', prompt: 'Design a distributed rate limiter using Redis.' },
  { label: 'Optimize PostgreSQL Query', prompt: 'How can I optimize a slow PostgreSQL query?' },
  { label: 'Extract Structured JSON', prompt: 'Given a text, extract a JSON object with specific fields.' },
];

const PromptEditor: React.FC = () => {
  const [systemPrompt, setSystemPrompt] = useState(
    'You are an AI research assistant. Provide accurate, structured, and easy-to-understand technical explanations.'
  );
  const [userPrompt, setUserPrompt] = useState('');
  const [selectedModel, setSelectedModel] = useState(models[0]);
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(1024);
  const [topP, setTopP] = useState(1);
  const [freqPenalty, setFreqPenalty] = useState(0);
  const [stream, setStream] = useState(true);
  const [showTrace, setShowTrace] = useState(false);
  const [strictJson, setStrictJson] = useState(false);

  const applyPreset = (preset: typeof presets[0]) => {
    setUserPrompt(preset.prompt);
  };

  return (
    <div className="space-y-4">
      {/* Preset selector */}
      <div>
        <label className="block text-sm font-medium text-secondary-text mb-1">Prompt Preset</label>
        <select
          className="w-full border border-border rounded-md p-2 bg-white"
          onChange={(e) => {
            const p = presets.find((pr) => pr.label === e.target.value);
            if (p) applyPreset(p);
          }}
        >
          <option value="">-- Select preset --</option>
          {presets.map((p) => (
            <option key={p.label} value={p.label}>
              {p.label}
            </option>
          ))}
        </select>
      </div>
      {/* System prompt */}
      <div>
        <label className="block text-sm font-medium text-secondary-text mb-1">System Instructions</label>
        <textarea
          className="w-full h-24 border border-border rounded-md p-2 bg-white resize-none"
          value={systemPrompt}
          onChange={(e) => setSystemPrompt(e.target.value)}
        />
      </div>
      {/* User prompt */}
      <div>
        <label className="block text-sm font-medium text-secondary-text mb-1">User Prompt</label>
        <textarea
          className="w-full h-32 border border-border rounded-md p-2 bg-white resize-none"
          placeholder="Enter your prompt here..."
          value={userPrompt}
          onChange={(e) => setUserPrompt(e.target.value)}
        />
      </div>
      {/* Model selector */}
      <div>
        <label className="block text-sm font-medium text-secondary-text mb-1">Model</label>
        <select
          className="w-full border border-border rounded-md p-2 bg-white"
          value={selectedModel.id}
          onChange={(e) => setSelectedModel(models.find((m) => m.id === e.target.value) || models[0])}
        >
          {models.map((m) => (
            <option key={m.id} value={m.id}>
              {m.name}
            </option>
          ))}
        </select>
      </div>
      {/* Parameter sliders */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-secondary-text mb-1">
            Temperature ({temperature.toFixed(2)})
          </label>
          <input
            type="range"
            min={0}
            max={2}
            step={0.01}
            value={temperature}
            onChange={(e) => setTemperature(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-secondary-text mb-1">
            Max Tokens ({maxTokens})
          </label>
          <input
            type="range"
            min={256}
            max={8192}
            step={256}
            value={maxTokens}
            onChange={(e) => setMaxTokens(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-secondary-text mb-1">Top P ({topP})</label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={topP}
            onChange={(e) => setTopP(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-secondary-text mb-1">
            Frequency Penalty ({freqPenalty})
          </label>
          <input
            type="range"
            min={-2}
            max={2}
            step={0.1}
            value={freqPenalty}
            onChange={(e) => setFreqPenalty(parseFloat(e.target.value))}
            className="w-full"
          />
        </div>
      </div>
      {/* Toggles */}
      <div className="flex items-center space-x-4">
        <label className="flex items-center space-x-2 text-sm text-secondary-text">
          <input type="checkbox" checked={stream} onChange={(e) => setStream(e.target.checked)} className="form-checkbox h-4 w-4 text-peach-accent" />
          <span>Stream Response</span>
        </label>
        <label className="flex items-center space-x-2 text-sm text-secondary-text">
          <input type="checkbox" checked={showTrace} onChange={(e) => setShowTrace(e.target.checked)} className="form-checkbox h-4 w-4 text-peach-accent" />
          <span>Show Thinking Trace</span>
        </label>
        <label className="flex items-center space-x-2 text-sm text-secondary-text">
          <input type="checkbox" checked={strictJson} onChange={(e) => setStrictJson(e.target.checked)} className="form-checkbox h-4 w-4 text-peach-accent" />
          <span>Strict JSON Output</span>
        </label>
      </div>
    </div>
  );
};

export default PromptEditor;
