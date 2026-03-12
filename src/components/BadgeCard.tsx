interface BadgeCardProps {
  name: string;
  description: string;
  iconUrl: string | null;
  unlockedAt?: string;
}

/**
 * Displays a single badge with its icon, name, description, and unlock date.
 */
export default function BadgeCard({ name, description, iconUrl, unlockedAt }: BadgeCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-xl border p-4 transition hover:shadow-md">
      {/* Badge icon or fallback */}
      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-yellow-100 text-2xl">
        {iconUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={iconUrl} alt={name} className="h-10 w-10 rounded-full object-cover" />
        ) : (
          '🏅'
        )}
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="truncate font-semibold">{name}</h3>
        <p className="text-sm text-gray-500">{description}</p>
        {unlockedAt && (
          <p className="mt-1 text-xs text-gray-400">
            Unlocked {new Date(unlockedAt).toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
}
