import React, { useState } from 'react';
import PromptEditor from '../components/PromptEditor';
import ResponsePanel from '../components/ResponsePanel';

const Playground: React.FC = () => {
  const [response, setResponse] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const runPrompt = async () => {
    setLoading(true);
    // In a real app we would collect the prompt data from PromptEditor via context or props.
    // Here we simulate a fixed request.
    const res = await import('../lib/demoLLM').then(m => m.demoLLM('nebula-4.5-ultra', 'Demo prompt'));
    setResponse(res);
    setLoading(false);
  };

  return (
    <section className="p-8 bg-secondary-bg min-h-screen">
      <h2 className="text-2xl font-bold text-primary-text mb-4">LLM Studio Playground</h2>
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-border p-4">
          <PromptEditor />
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-border p-4">
          <ResponsePanel response={response} loading={loading} />
        </div>
      </div>
      <div className="mt-4 flex space-x-4">
        <button onClick={runPrompt} className="bg-peach-accent text-white px-4 py-2 rounded-md hover:bg-soft-peach transition-colors">
          Run Prompt
        </button>
        <button className="bg-corall-accent text-white px-4 py-2 rounded-md hover:bg-apricot transition-colors">
          Clear
        </button>
      </div>
    </section>
  );
};

export default Playground;
