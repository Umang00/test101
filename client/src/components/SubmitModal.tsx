import { useState } from 'react';
import { submitTranslation } from '../api';

interface SubmitModalProps {
  onClose: () => void;
}

export function SubmitModal({ onClose }: SubmitModalProps) {
  const [corporateBS, setCorporateBS] = useState('');
  const [honestTranslation, setHonestTranslation] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!corporateBS.trim() || !honestTranslation.trim()) {
      setError('Both fields are required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      await submitTranslation(corporateBS, honestTranslation);
      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch {
      setError('Failed to submit. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 rounded-2xl p-6 max-w-lg w-full border border-gray-700">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">Submit a Translation</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
          >
            ✕
          </button>
        </div>

        {success ? (
          <div className="text-center py-8">
            <span className="text-5xl">🎉</span>
            <p className="text-green-400 font-medium mt-4">
              Thanks for your submission!
            </p>
            <p className="text-gray-400 text-sm mt-2">
              It will appear after review.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Corporate BS Phrase
              </label>
              <input
                type="text"
                value={corporateBS}
                onChange={(e) => setCorporateBS(e.target.value)}
                placeholder="e.g., Let's leverage our synergies"
                className="w-full bg-gray-800 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500"
                maxLength={500}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                What It Actually Means
              </label>
              <input
                type="text"
                value={honestTranslation}
                onChange={(e) => setHonestTranslation(e.target.value)}
                placeholder="e.g., Let's combine random things and hope for magic"
                className="w-full bg-gray-800 border border-gray-600 rounded-lg p-3 text-white placeholder-gray-500 focus:outline-none focus:border-pink-500"
                maxLength={500}
              />
            </div>

            {error && (
              <p className="text-red-400 text-sm">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gradient-to-r from-pink-600 to-red-600 hover:from-pink-500 hover:to-red-500 disabled:from-gray-600 disabled:to-gray-600 rounded-lg font-semibold text-white transition-all"
            >
              {loading ? 'Submitting...' : 'Submit Translation'}
            </button>

            <p className="text-gray-500 text-xs text-center">
              Submissions are reviewed before appearing on the Wall of Shame.
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
