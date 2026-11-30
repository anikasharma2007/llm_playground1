import React from 'react';
// import { Spinner } from 'lucide-react';

interface ResponsePanelProps {
  response: string;
  loading: boolean;
}

const ResponsePanel: React.FC<ResponsePanelProps> = ({ response, loading }) => {
  return (
    <div className="h-full flex flex-col">
      {loading ? (
        <div className="flex-1 flex items-center justify-center text-peach-accent">
          {/* <Spinner className="animate-spin h-8 w-8" /> */}
        </div>
      ) : (
        <pre className="whitespace-pre-wrap text-sm text-primary-text overflow-y-auto" style={{ maxHeight: '400px' }}>
          {response || 'Run a prompt to see the response.'}
        </pre>
      )}
    </div>
  );
};

export default ResponsePanel;
