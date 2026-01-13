interface Props {
  value?: number;
  count?: number;
}

export function Rating({ value, count }: Props) {
  if (!value) return null;

  return (
    <div className="flex items-center gap-2">
      <span className="font-semibold">{value.toFixed(1)}</span>
      <span aria-hidden>⭐</span>
      {count !== undefined && (
        <span className="text-sm text-gray-500">
          ({count} reviews)
        </span>
      )}
    </div>
  );
}
