interface ProgressRingProps {
  completed: number;
  total: number;
  size?: number;
  strokeWidth?: number;
}

export function ProgressRing({
  completed,
  total,
  size = 120,
  strokeWidth = 8,
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (completed / total) * circumference;
  const percentage = Math.round((completed / total) * 100);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative" style={{ width: size, height: size }}>
        <svg
          width={size}
          height={size}
          className="transform -rotate-90"
          style={{ filter: "drop-shadow(0 0 8px rgba(139, 115, 85, 0.2))" }}
        >
          {/* Background circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#3a3a3a"
            strokeWidth={strokeWidth}
            strokeDasharray="5,5"
            opacity="0.5"
          />

          {/* Progress circle */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#c9a876"
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            className="transition-all duration-500"
            style={{
              filter: "drop-shadow(0 0 4px rgba(201, 168, 118, 0.4))",
            }}
          />
        </svg>

        {/* Center text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-2xl font-bold text-sketch">{percentage}%</div>
          <div className="text-xs text-sketch-muted">
            {completed}/{total}
          </div>
        </div>
      </div>

      {/* Label */}
      <div className="text-center">
        <div className="text-sm font-bold text-sketch">Course Progress</div>
        <div className="text-xs text-sketch-muted">
          {completed} of {total} chapters completed
        </div>
      </div>
    </div>
  );
}
