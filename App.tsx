import React, { useState } from 'react';
import Header from './components/Header';
import ApiKeyGate from './components/ApiKeyGate';
import InputSection from './components/InputSection';
import Dashboard from './components/Dashboard';
import PromptViewer from './components/PromptViewer';
import { AnalysisResult, DealStage, SalesFramework } from './types';
import { analyzeSalesCall, transcribeAudio } from './services/geminiService';

const App: React.FC = () => {
  const [apiKey, setApiKey] = useState<string>("");
  const [data, setData] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [isPromptOpen, setIsPromptOpen] = useState(false);

  const handleApiKeySubmit = (key: string) => {
    setApiKey(key);
  };

  const handleTranscription = async (file: File) => {
    if (!apiKey) return "";
    return await transcribeAudio(apiKey, file);
  }

  const handleAnalyze = async (input: { file?: File; text?: string; framework: SalesFramework; stage: DealStage }) => {
    if (!apiKey) return;
    setLoading(true);

    try {
      let transcript = input.text || "";
      
      // If we only have a file and no text, transcribe first (redundancy check, 
      // though InputSection tries to handle this)
      if (!transcript && input.file) {
        transcript = await transcribeAudio(apiKey, input.file);
      }

      if (!transcript) {
        throw new Error("No transcript available for analysis.");
      }

      const result = await analyzeSalesCall(apiKey, transcript, input.framework, input.stage);
      setData(result);
    } catch (error) {
      console.error(error);
      alert("Analysis failed. Please check your API key and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#F5F5F5] font-serif-body selection:bg-[#D4AF37] selection:text-black">
      <Header 
        onOpenPrompt={() => setIsPromptOpen(true)} 
        momentumScore={data?.performance_metrics.deal_momentum_score}
      />
      
      <main className="pt-24 pb-12 px-4">
        {!apiKey ? (
          <ApiKeyGate onKeySubmit={handleApiKeySubmit} />
        ) : (
          <>
            {!data ? (
              <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-12">
                 <div className="text-center space-y-4">
                    <h2 className="font-cinzel text-3xl md:text-5xl text-[#F5F5F5]">
                        Revenue Intelligence <br />
                        <span className="text-[#D4AF37]">Engineered</span>
                    </h2>
                    <p className="text-[#C4C4C4] max-w-xl mx-auto">
                        Upload a call or paste a transcript to generate executive-grade coaching insights using the GAIMvantage neural engine.
                    </p>
                 </div>
                 <InputSection 
                    onAnalyze={handleAnalyze} 
                    isProcessing={loading} 
                    onTranscriptionRequest={handleTranscription}
                 />
              </div>
            ) : (
              <Dashboard data={data} />
            )}
          </>
        )}
      </main>

      <PromptViewer isOpen={isPromptOpen} onClose={() => setIsPromptOpen(false)} />
      
      {/* Footer Branding */}
      <footer className="border-t border-[#222] py-8 text-center text-xs text-[#444] font-cinzel">
        GAIMvantage &copy; 2024. Powered by Gemini.
      </footer>
    </div>
  );
};

export default App;
