import { Search } from "lucide-react";

interface SearchBarProps {
    // Fixed: renamed to match Home.tsx usage (value / onchange)
    value: string;
    onchange: (value: string) => void;
}

export default function SearchBar({ value, onchange }: SearchBarProps) {
    return (
        <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
            <input
                type="text"
                placeholder="Search todos…"
                value={value}
                onChange={(e) => onchange(e.target.value)}
                // Fixed: "test-sm" → "text-sm", "md-4" → "mb-4"
                className="w-full border border-input bg-background pl-9 pr-4 py-2 rounded-md text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-ring transition-shadow"
            />
        </div>
    );
}