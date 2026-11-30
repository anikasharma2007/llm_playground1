// src/data/models.ts
export interface ModelInfo {
  id: string;
  name: string;
  provider: string;
  category: string;
  context: string;
  velocity: number; // tokens per second
  ttft: number; // ms
  mmlu: string;
  humaneval: string;
  price: string; // price per 1M tokens
}

export const models: ModelInfo[] = [
  {
    id: 'nebula-4.5-ultra',
    name: 'Nebula-4.5 Ultra',
    provider: 'ElectricLab Frontier',
    category: 'Flagship',
    context: '256K',
    velocity: 168,
    ttft: 21,
    mmlu: '93.4%',
    humaneval: '94.8%',
    price: '$2.50 / 1M',
  },
  {
    id: 'quantum-r2-reasoner',
    name: 'Quantum-R2 Reasoner',
    provider: 'ElectricLab Research',
    category: 'Reasoning',
    context: '192K',
    velocity: 118,
    ttft: 34,
    mmlu: '94.1%',
    humaneval: '93.2%',
    price: '$3.00 / 1M',
  },
  {
    id: 'volt-3.5-flash',
    name: 'Volt-3.5 Flash',
    provider: 'ElectricLab Edge',
    category: 'Ultra-Fast',
    context: '128K',
    velocity: 312,
    ttft: 11,
    mmlu: '86.2%',
    humaneval: '87.9%',
    price: '$0.25 / 1M',
  },
  {
    id: 'helix-code-70b',
    name: 'Helix-Code 70B',
    provider: 'ElectricLab Systems',
    category: 'Coding',
    context: '128K',
    velocity: 215,
    ttft: 16,
    mmlu: '88%',
    humaneval: '95.6%',
    price: '$0.80 / 1M',
  },
  {
    id: 'aether-4-omni',
    name: 'Aether-4 Omni',
    provider: 'ElectricLab Vision',
    category: 'Multimodal',
    context: '256K',
    velocity: 152,
    ttft: 24,
    mmlu: '91.5%',
    humaneval: '90.1%',
    price: '$1.80 / 1M',
  },
  {
    id: 'pulse-mini-edge',
    name: 'Pulse-Mini Edge',
    provider: 'ElectricLab Micro',
    category: 'Low-Cost',
    context: '64K',
    velocity: 385,
    ttft: 8,
    mmlu: '81.4%',
    humaneval: '82%',
    price: '$0.08 / 1M',
  },
];
