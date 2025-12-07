import React, { useState } from 'react';
import { Upload, FileText, Mic, Play, Loader2 } from 'lucide-react';
import { DEAL_STAGES, SALES_FRAMEWORKS } from '../constants';
import { DealStage, SalesFramework } from '../types';

interface InputSectionProps {
  onAnalyze: (data: { file?: File; text?: string; framework: SalesFramework; stage: DealStage }) => void;
  isProcessing: boolean;
  onTranscriptionRequest?: (file: File) => Promise<string>;
}

const InputSection: React.FC<InputSectionProps> = ({ onAnalyze, isProcessing, onTranscriptionRequest }) => {
  const [mode, setMode] = useState<'upload' | 'text'>('upload');
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState('');
  const [framework, setFramework] = useState<SalesFramework>('MEDDIC');
  const [stage, setStage] = useState<DealStage>('Discovery');
  const [transcribing, setTranscribing] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleTranscribe = async () => {
    if (!file || !onTranscriptionRequest) return;
    setTranscribing(true);
    try {
      const result = await onTranscriptionRequest(file);
      setText(result);
      setMode('text'); // Switch to text mode to show/edit transcript
    } catch (err) {
      alert("Transcription failed. Please try again.");
    } finally {
      setTranscribing(false);
    }
  };

  const handleAnalyze = () => {
    if (mode === 'upload' && file) {
        // If user just uploads and hits analyze, we assume they want transcription + analysis
        // But for this UI flow, it's better to force transcription first or allow text input.
        // Let's assume onAnalyze handles the flow if a file is passed, 
        // OR we force transcription first in the UI. 
        // For simplicity: If file present and no text, transcribe first? 
        // Actually, let's just pass what we have.
        onAnalyze({ file, framework, stage });
    } else if (mode === 'text' && text) {
        onAnalyze({ text, framework, stage });
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 animate-fade-in">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Configuration Panel */}
        <div className="bg-[#0F0F0F] border border-[#222222] p-6 rounded-lg relative overflow-hidden">
          <div className="absolute top-0 left-0 w-1 h-full bg-[#D4AF37]" />
          <h3 className="font-cinzel text-lg text-[#F5F5F5] mb-4">Context & Framework</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-serif-body text-[#C4C4C4] mb-2 uppercase tracking-wider">Sales Methodology</label>
              <div className="grid grid-cols-2 gap-2">
                {SALES_FRAMEWORKS.map(f => (
                  <button
                    key={f}
                    onClick={() => setFramework(f)}
                    className={`text-xs py-2 px-3 border transition-all duration-200 ${
                      framework === f 
                        ? 'bg-[#D4AF37] text-[#050505] border-[#D4AF37] font-bold' 
                        : 'bg-transparent text-[#666] border-[#333] hover:border-[#666]'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-serif-body text-[#C4C4C4] mb-2 uppercase tracking-wider">Deal Stage</label>
              <select 
                value={stage}
                onChange={(e) => setStage(e.target.value as DealStage)}
                className="w-full bg-[#050505] border border-[#333] text-[#F5F5F5] text-sm py-2 px-3 focus:outline-none focus:border-[#D4AF37]"
              >
                {DEAL_STAGES.map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Input Panel */}
        <div className="bg-[#0F0F0F] border border-[#222222] p-6 rounded-lg flex flex-col relative">
          <div className="flex border-b border-[#222222] mb-4">
            <button
              onClick={() => setMode('upload')}
              className={`flex-1 pb-2 text-sm font-cinzel transition-colors ${
                mode === 'upload' ? 'text-[#D4AF37] border-b border-[#D4AF37]' : 'text-[#666]'
              }`}
            >
              Upload Audio
            </button>
            <button
              onClick={() => setMode('text')}
              className={`flex-1 pb-2 text-sm font-cinzel transition-colors ${
                mode === 'text' ? 'text-[#D4AF37] border-b border-[#D4AF37]' : 'text-[#666]'
              }`}
            >
              Paste Transcript
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-center">
            {mode === 'upload' ? (
              <div className="border-2 border-dashed border-[#333] hover:border-[#D4AF37] rounded-lg p-6 flex flex-col items-center justify-center transition-colors cursor-pointer relative h-48">
                <input 
                  type="file" 
                  accept="audio/*" 
                  onChange={handleFileChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />
                <Upload className="w-8 h-8 text-[#666] mb-2" />
                <p className="text-sm text-[#C4C4C4] font-serif-body">
                  {file ? file.name : "Drop audio file or click to browse"}
                </p>
                {file && !transcribing && (
                   <button 
                     onClick={(e) => { e.preventDefault(); handleTranscribe(); }}
                     className="mt-4 z-10 bg-[#222] hover:bg-[#333] text-[#D4AF37] text-xs py-1 px-3 rounded border border-[#D4AF37] flex items-center gap-1"
                   >
                     <Mic className="w-3 h-3" /> Transcribe First
                   </button>
                )}
                {transcribing && (
                    <div className="mt-4 flex items-center gap-2 text-[#D4AF37] text-xs">
                        <Loader2 className="w-4 h-4 animate-spin" /> Transcribing...
                    </div>
                )}
              </div>
            ) : (
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Paste call transcript here..."
                className="w-full h-48 bg-[#050505] border border-[#333] p-3 text-sm text-[#F5F5F5] focus:outline-none focus:border-[#D4AF37] resize-none font-serif-body"
              />
            )}
          </div>
        </div>
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleAnalyze}
          disabled={isProcessing || (!file && !text)}
          className="bg-[#D4AF37] text-[#050505] font-cinzel font-bold text-lg py-3 px-12 rounded-sm shadow-[0_0_15px_rgba(212,175,55,0.2)] hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] hover:bg-[#F4DF90] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-3"
        >
          {isProcessing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" /> Analyzing Intelligence...
            </>
          ) : (
            <>
              <Play className="w-5 h-5 fill-current" /> Run Analysis
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default InputSection;
