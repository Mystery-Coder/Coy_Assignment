import { Heart } from "lucide-react";

export default function HomePage() {
  return (
    <div className="max-w-sm mx-auto min-h-dvh flex flex-col items-center justify-center px-6 text-center gap-5">
      <div className="w-20 h-20 bg-rose-100 rounded-3xl flex items-center justify-center shadow-sm">
        <Heart className="text-rose-500" size={36} fill="currentColor" />
      </div>

      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Coy</h1>
        <p className="text-gray-500 text-sm leading-relaxed">
          Your secret crush space.
          <br />
          Mutual feelings, no awkwardness.
        </p>
      </div>

      <div className="w-full px-5 py-4 bg-rose-50 rounded-2xl border border-rose-100">
        <p className="text-sm text-rose-700 font-medium">
          👆 Tap <strong>Discover</strong> below to start swiping!
        </p>
      </div>

      <p className="text-xs text-gray-400 mt-2">
        This tab is coming soon · Home screen placeholder
      </p>
    </div>
  );
}
