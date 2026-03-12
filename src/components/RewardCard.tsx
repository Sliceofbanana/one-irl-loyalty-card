interface RewardCardProps {
  name: string;
  description: string;
  pointsCost: number;
  stock: number;
  /** Current user's total points (to determine if they can claim). */
  userPoints: number;
  onClaim: () => void;
  claiming?: boolean;
}

/**
 * Card component for displaying a claimable reward.
 */
export default function RewardCard({
  name,
  description,
  pointsCost,
  stock,
  userPoints,
  onClaim,
  claiming = false,
}: RewardCardProps) {
  const canAfford = userPoints >= pointsCost;
  const inStock = stock > 0;

  return (
    <div className="flex flex-col justify-between rounded-xl border p-4 transition hover:shadow-md">
      <div>
        <h3 className="font-semibold">{name}</h3>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <span className="text-lg font-bold text-blue-600">{pointsCost}</span>
          <span className="ml-1 text-sm text-gray-400">pts</span>
        </div>
        <span className="text-xs text-gray-400">{stock} left</span>
      </div>

      <button
        onClick={onClaim}
        disabled={!canAfford || !inStock || claiming}
        className="mt-3 w-full rounded-lg bg-blue-600 px-4 py-2 text-sm text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {claiming ? 'Claiming...' : !inStock ? 'Out of Stock' : !canAfford ? 'Not Enough Points' : 'Claim'}
      </button>
    </div>
  );
}
