import { useState, useEffect } from 'react';
import { getWallOfShame, vote } from '../api';
import type { WallOfShameItem } from '../types';

export function WallOfShame() {
  const [items, setItems] = useState<WallOfShameItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [votedItems, setVotedItems] = useState<Set<number>>(new Set());

  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const response = await getWallOfShame();
      setItems(response.translations);
    } catch (error) {
      console.error('Failed to load wall of shame:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (id: number, voteType: 'up' | 'down') => {
    if (votedItems.has(id)) return;

    try {
      await vote(id, voteType);
      setVotedItems(prev => new Set(prev).add(id));

      // Optimistically update the UI
      setItems(prev =>
        prev.map(item =>
          item.id === id
            ? {
                ...item,
                upvotes: voteType === 'up' ? item.upvotes + 1 : item.upvotes,
                downvotes: voteType === 'down' ? item.downvotes + 1 : item.downvotes,
              }
            : item
        )
      );
    } catch (error) {
      console.error('Vote failed:', error);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      meetings: 'bg-blue-500/20 text-blue-400',
      email: 'bg-purple-500/20 text-purple-400',
      culture: 'bg-pink-500/20 text-pink-400',
      workload: 'bg-orange-500/20 text-orange-400',
      layoffs: 'bg-red-500/20 text-red-400',
      benefits: 'bg-green-500/20 text-green-400',
      career: 'bg-yellow-500/20 text-yellow-400',
      hiring: 'bg-indigo-500/20 text-indigo-400',
    };
    return colors[category] || 'bg-gray-500/20 text-gray-400';
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          🏆 Wall of Shame
        </h2>
        <p className="text-gray-400 mt-2">
          The most upvoted corporate BS translations
        </p>
      </div>

      <div className="space-y-4">
        {items.map((item, index) => (
          <div
            key={item.id}
            className={`bg-gray-800/50 backdrop-blur-sm rounded-xl p-5 border border-gray-700 transition-all hover:border-gray-600 ${
              item.is_featured ? 'ring-2 ring-pink-500/30' : ''
            }`}
          >
            <div className="flex items-start gap-4">
              {/* Rank */}
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-pink-600 to-purple-600 flex items-center justify-center text-white font-bold text-lg">
                {index + 1}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-gray-400 line-through text-sm">
                      "{item.corporate_bs}"
                    </p>
                    <p className="text-pink-400 text-lg font-medium mt-1">
                      → {item.honest_translation}
                    </p>
                  </div>
                  <span className={`text-xs px-2 py-1 rounded-full whitespace-nowrap ${getCategoryColor(item.category)}`}>
                    {item.category}
                  </span>
                </div>

                {/* Voting */}
                <div className="flex items-center gap-4 mt-4">
                  <button
                    onClick={() => handleVote(item.id, 'up')}
                    disabled={votedItems.has(item.id)}
                    className={`flex items-center gap-1 px-3 py-1 rounded-lg transition-colors ${
                      votedItems.has(item.id)
                        ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                        : 'bg-green-500/20 text-green-400 hover:bg-green-500/30'
                    }`}
                  >
                    👍 {item.upvotes}
                  </button>
                  <button
                    onClick={() => handleVote(item.id, 'down')}
                    disabled={votedItems.has(item.id)}
                    className={`flex items-center gap-1 px-3 py-1 rounded-lg transition-colors ${
                      votedItems.has(item.id)
                        ? 'bg-gray-700 text-gray-500 cursor-not-allowed'
                        : 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
                    }`}
                  >
                    👎 {item.downvotes}
                  </button>

                  {item.is_featured && (
                    <span className="text-yellow-500 text-sm flex items-center gap-1">
                      ⭐ Featured
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
