import React, { useMemo, useCallback } from 'react';

interface GeneratedPlanProps {
  plan: string;
  onReset: () => void;
}

const GeneratedPlan: React.FC<GeneratedPlanProps> = ({ plan, onReset }) => {
    
    const planElements = useMemo(() => {
        return plan.split('\n').map((line, index) => {
            if (line.trim() === '') return <div key={index} className="h-4"></div>;

            if (line.startsWith('### ')) {
                return <h3 key={index} className="text-xl font-semibold text-secondary mt-4 mb-2">{line.substring(4)}</h3>;
            }
            if (line.startsWith('## ')) {
                return <h2 key={index} className="text-2xl font-bold text-white mt-6 mb-3 border-b-2 border-secondary pb-1">{line.substring(3)}</h2>;
            }
            if (line.startsWith('# ')) {
                return <h1 key={index} className="text-3xl font-bold text-accent mb-4">{line.substring(2)}</h1>;
            }
            if (line.startsWith('* ') || line.startsWith('- ')) {
                return <li key={index} className="ml-6 list-disc">{line.substring(2)}</li>;
            }

            const parts = line.split(/(\*\*.*?\*\*|\*.*?\*)/g).filter(Boolean);

            return (
                <p key={index} className="my-1">
                    {parts.map((part, i) => {
                        if (part.startsWith('**') && part.endsWith('**')) {
                            return <strong key={i}>{part.slice(2, -2)}</strong>;
                        }
                        if (part.startsWith('*') && part.endsWith('*')) {
                            return <em key={i}>{part.slice(1, -1)}</em>;
                        }
                        return <span key={i}>{part}</span>;
                    })}
                </p>
            );
        });
    }, [plan]);

    const handleDownload = useCallback(() => {
        const blob = new Blob([plan], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const destination = plan.match(/# Your Awesome Trip to (.*)/)?.[1] || 'trip';
        a.download = `WanderWise-Itinerary-${destination.replace(/ /g, '_')}.txt`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }, [plan]);

    return (
        <div className="animate-slide-in-up text-left text-white">
            <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-6">Your Personal Itinerary</h2>
            <div className="bg-white bg-opacity-10 p-4 sm:p-6 rounded-lg max-h-[60vh] overflow-y-auto text-gray-200 text-base leading-relaxed">
                {planElements}
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
                <button 
                    onClick={onReset}
                    className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-secondary transform hover:scale-105 transition-all duration-300 flex items-center justify-center"
                >
                    <i className="fa-solid fa-arrow-left mr-3"></i>
                    Plan Another Trip
                </button>
                 <button 
                    onClick={handleDownload}
                    className="w-full bg-green-600 text-white font-bold py-3 px-4 rounded-lg shadow-lg hover:bg-green-700 transform hover:scale-105 transition-all duration-300 flex items-center justify-center"
                >
                    <i className="fa-solid fa-download mr-3"></i>
                    Download Itinerary
                </button>
            </div>
        </div>
    );
};

export default GeneratedPlan;