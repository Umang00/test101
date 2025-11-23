import { useState } from 'react';
import { decodeText } from '../api';
import type { DecodeResult } from '../types';
import { BSMeter } from './BSMeter';
import { ResultCard } from './ResultCard';

const PLACEHOLDER_EXAMPLES = [
  "Let's circle back on this and sync up with key stakeholders to leverage our core competencies.",
  "Per my last email, we need to take this offline and put a pin in it going forward.",
  "We're like a family here with unlimited PTO in our fast-paced environment.",
  "This is a growth opportunity that will require wearing many hats.",
  "Let's be transparent - we need to rightsize due to challenging market conditions."
];

export function Translator() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<DecodeResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [showCard, setShowCard] = useState(false);

  const handleDecode = async () => {
    if (!input.trim()) return;

    setLoading(true);
    try {
      const decoded = await decodeText(input);
      setResult(decoded);
    } catch (error) {
      console.error('Decode failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExample = () => {
    const randomExample = PLACEHOLDER_EXAMPLES[Math.floor(Math.random() * PLACEHOLDER_EXAMPLES.length)];
    setInput(randomExample);
  };

  const handleClear = () => {
    setInput('');
    setResult(null);
    setShowCard(false);
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      {/* Input Section */}
      <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
        <div className="flex justify-between items-center mb-4">
          <label className="text-lg font-semibold text-gray-200">
            Paste Corporate BS Here
          </label>
          <button
            onClick={handleExample}
            className="text-sm text-pink-400 hover:text-pink-300 transition-colors"
          >
            Try an example →
          </button>
        </div>

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Drop that corporate email, Slack message, or job posting here..."
          className="w-full h-40 bg-gray-900/50 border border-gray-600 rounded-xl p-4 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-500/20 transition-all resize-none"
          maxLength={2000}
        />

        <div className="flex justify-between items-center mt-4">
          <span className="text-sm text-gray-500">
            {input.length}/2000 characters
          </span>

          <div className="flex gap-3">
            {(input || result) && (
              <button
                onClick={handleClear}
                className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
              >
                Clear
              </button>
            )}
            <button
              onClick={handleDecode}
              disabled={!input.trim() || loading}
              className="px-8 py-3 bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-500 hover:to-red-500 disabled:from-gray-600 disabled:to-gray-600 disabled:cursor-not-allowed rounded-xl font-semibold text-white shadow-lg shadow-pink-500/20 transition-all duration-300 transform hover:scale-105 disabled:hover:scale-100"
            >
              {loading ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Decoding...
                </span>
              ) : (
                '🔍 Decode This BS'
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Results Section */}
      {result && (
        <div className="mt-8 animate-fade-in">
          {/* BS Score */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 mb-6">
            <BSMeter score={result.bsScore} />
          </div>

          {/* Decoded Text */}
          <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 mb-6">
            <h3 className="text-lg font-semibold text-gray-200 mb-4">
              What They Actually Mean:
            </h3>

            <div className="space-y-4">
              {result.matches.length > 0 ? (
                result.matches.map((match, index) => (
                  <div
                    key={index}
                    className="bg-gray-900/50 rounded-xl p-4 border-l-4 border-pink-500"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-gray-400 text-sm line-through">
                          "{match.corporate}"
                        </p>
                        <p className="text-pink-400 text-lg font-medium mt-1">
                          → {match.honest}
                        </p>
                      </div>
                      <span className="text-xs bg-gray-700 text-gray-300 px-2 py-1 rounded-full whitespace-nowrap">
                        {match.category}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <span className="text-4xl">🎉</span>
                  <p className="text-gray-400 mt-2">
                    Surprisingly, no corporate BS detected! This might actually be genuine human communication.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Share Button */}
          {result.matches.length > 0 && (
            <div className="flex justify-center">
              <button
                onClick={() => setShowCard(true)}
                className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-xl font-semibold text-white shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                📸 Generate Shareable Card
              </button>
            </div>
          )}
        </div>
      )}

      {/* Shareable Card Modal */}
      {showCard && result && (
        <ResultCard
          result={result}
          onClose={() => setShowCard(false)}
        />
      )}
    </div>
  );
}
