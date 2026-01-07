import { cn } from "@/lib/utils/cn";

export function Tabs({
  options,
  value,
  onChange
}: {
  options: string[];
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="flex gap-2 rounded-full bg-frost p-1">
      {options.map((option) => {
        const active = value === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={cn(
              "rounded-full px-4 py-2 text-xs font-semibold transition",
              active
                ? "bg-white text-ink shadow-soft"
                : "text-slate-500 hover:text-ink"
            )}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}
