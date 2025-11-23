import { useRef } from 'react';
import type { DecodeResult } from '../types';

interface ResultCardProps {
  result: DecodeResult;
  onClose: () => void;
}

export function ResultCard({ result, onClose }: ResultCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  const getScoreColor = () => {
    if (result.bsScore < 20) return 'from-green-600 to-emerald-600';
    if (result.bsScore < 40) return 'from-yellow-600 to-amber-600';
    if (result.bsScore < 60) return 'from-orange-600 to-red-500';
    if (result.bsScore < 80) return 'from-red-600 to-pink-600';
    return 'from-pink-600 to-purple-600';
  };

  const copyToClipboard = async () => {
    const text = result.matches
      .map(m => `"${m.corporate}" → ${m.honest}`)
      .join('\n\n');

    const shareText = `🔍 Corporate BS Decoded!\n\n${text}\n\nBS Score: ${result.bsScore}%\n\nDecode yours at Decodify 👉`;

    try {
      await navigator.clipboard.writeText(shareText);
      alert('Copied to clipboard!');
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  const shareToTwitter = () => {
    const text = `🔍 Just decoded some corporate BS!\n\nBS Score: ${result.bsScore}%\n\n"${result.matches[0]?.corporate}" → "${result.matches[0]?.honest}"\n\nDecode yours at Decodify 👇`;
    const url = encodeURIComponent(window.location.href);
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${url}`,
      '_blank'
    );
  };

  const shareToLinkedIn = () => {
    const url = encodeURIComponent(window.location.href);
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      '_blank'
    );
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="relative w-full max-w-lg">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 text-gray-400 hover:text-white transition-colors"
        >
          ✕ Close
        </button>

        {/* Card */}
        <div
          ref={cardRef}
          className={`bg-gradient-to-br ${getScoreColor()} p-1 rounded-2xl shadow-2xl`}
        >
          <div className="bg-gray-900 rounded-xl p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🔍</span>
                <span className="font-bold text-xl bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
                  DECODIFY
                </span>
              </div>
              <div className="text-right">
                <div className="text-3xl font-black text-white">
                  {result.bsScore}%
                </div>
                <div className="text-xs text-gray-400">BS SCORE</div>
              </div>
            </div>

            {/* Translations */}
            <div className="space-y-4 mb-6">
              {result.matches.slice(0, 3).map((match, index) => (
                <div key={index} className="bg-gray-800/50 rounded-lg p-3">
                  <p className="text-gray-500 text-sm line-through">
                    "{match.corporate}"
                  </p>
                  <p className="text-pink-400 font-medium mt-1">
                    → {match.honest}
                  </p>
                </div>
              ))}
              {result.matches.length > 3 && (
                <p className="text-center text-gray-500 text-sm">
                  +{result.matches.length - 3} more translations
                </p>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-gray-700">
              <span className="text-gray-500 text-sm">
                decodify.app
              </span>
              <span className="text-gray-500 text-sm">
                {new Date().toLocaleDateString()}
              </span>
            </div>
          </div>
        </div>

        {/* Share buttons */}
        <div className="flex justify-center gap-3 mt-6">
          <button
            onClick={copyToClipboard}
            className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded-lg text-white transition-colors flex items-center gap-2"
          >
            📋 Copy
          </button>
          <button
            onClick={shareToTwitter}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-400 rounded-lg text-white transition-colors flex items-center gap-2"
          >
            𝕏 Tweet
          </button>
          <button
            onClick={shareToLinkedIn}
            className="px-4 py-2 bg-blue-700 hover:bg-blue-600 rounded-lg text-white transition-colors flex items-center gap-2"
          >
            in Share
          </button>
        </div>
      </div>
    </div>
  );
}
