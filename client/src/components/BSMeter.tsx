interface BSMeterProps {
  score: number;
}

export function BSMeter({ score }: BSMeterProps) {
  const getColor = () => {
    if (score < 20) return 'bg-green-500';
    if (score < 40) return 'bg-yellow-500';
    if (score < 60) return 'bg-orange-500';
    if (score < 80) return 'bg-red-500';
    return 'bg-pink-600';
  };

  const getLabel = () => {
    if (score < 20) return 'Relatively Human';
    if (score < 40) return 'Mildly Corporate';
    if (score < 60) return 'Peak LinkedIn';
    if (score < 80) return 'Toxic Positivity';
    return 'Pure Corporate Poison';
  };

  const getEmoji = () => {
    if (score < 20) return '😊';
    if (score < 40) return '🤔';
    if (score < 60) return '😬';
    if (score < 80) return '🤮';
    return '☠️';
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-2">
        <span className="text-sm font-medium text-gray-300">BS Score</span>
        <span className="text-2xl">{getEmoji()}</span>
      </div>

      <div className="w-full bg-gray-700 rounded-full h-4 overflow-hidden">
        <div
          className={`h-full ${getColor()} transition-all duration-1000 ease-out`}
          style={{ width: `${score}%` }}
        />
      </div>

      <div className="flex justify-between items-center mt-2">
        <span className={`text-lg font-bold ${getColor().replace('bg-', 'text-')}`}>
          {score}%
        </span>
        <span className="text-sm text-gray-400">{getLabel()}</span>
      </div>
    </div>
  );
}
