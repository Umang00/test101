import { useState } from 'react';
import { Translator } from './components/Translator';
import { WallOfShame } from './components/WallOfShame';
import { SubmitModal } from './components/SubmitModal';

type Tab = 'translate' | 'wall';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('translate');
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 text-white">
      {/* Header */}
      <header className="border-b border-gray-800">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl">🔍</span>
              <div>
                <h1 className="text-3xl font-black bg-gradient-to-r from-pink-400 via-red-400 to-purple-400 bg-clip-text text-transparent">
                  DECODIFY
                </h1>
                <p className="text-gray-400 text-sm">
                  Corporate BS Translator
                </p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex gap-2">
              <button
                onClick={() => setActiveTab('translate')}
                className={`px-5 py-2 rounded-lg font-medium transition-all ${
                  activeTab === 'translate'
                    ? 'bg-pink-600 text-white'
                    : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                🔍 Translate
              </button>
              <button
                onClick={() => setActiveTab('wall')}
                className={`px-5 py-2 rounded-lg font-medium transition-all ${
                  activeTab === 'wall'
                    ? 'bg-pink-600 text-white'
                    : 'bg-gray-800 text-gray-400 hover:text-white hover:bg-gray-700'
                }`}
              >
                🏆 Wall of Shame
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section (only on translate tab) */}
      {activeTab === 'translate' && (
        <section className="max-w-6xl mx-auto px-4 py-12 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Decode What They{' '}
            <span className="bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent">
              Actually Mean
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-8">
            Paste any corporate email, Slack message, or job posting.
            We'll translate the BS into brutally honest language.
          </p>

          {/* Feature badges */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            <span className="px-4 py-2 bg-gray-800/50 rounded-full text-sm text-gray-300 border border-gray-700">
              ✨ 50+ Corporate Phrases
            </span>
            <span className="px-4 py-2 bg-gray-800/50 rounded-full text-sm text-gray-300 border border-gray-700">
              📊 BS Score Calculator
            </span>
            <span className="px-4 py-2 bg-gray-800/50 rounded-full text-sm text-gray-300 border border-gray-700">
              📸 Shareable Cards
            </span>
          </div>
        </section>
      )}

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 pb-20">
        {activeTab === 'translate' ? <Translator /> : <WallOfShame />}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8">
        <div className="max-w-6xl mx-auto px-4 text-center text-gray-500 text-sm">
          <p>
            Made for everyone drowning in corporate speak 💀
          </p>
          <p className="mt-2">
            <button
              onClick={() => setShowSubmitModal(true)}
              className="text-pink-400 hover:text-pink-300 transition-colors"
            >
              Submit a Translation
            </button>
            {' • '}
            <span className="text-gray-500">
              Built with rage and caffeine
            </span>
          </p>
        </div>
      </footer>

      {/* Submit Modal */}
      {showSubmitModal && (
        <SubmitModal onClose={() => setShowSubmitModal(false)} />
      )}
    </div>
  );
}

export default App;
