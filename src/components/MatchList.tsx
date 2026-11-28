import { Profile } from "@/lib/types";
import { MapPin } from "lucide-react";

interface Props {
  matches: Profile[];
}

export default function MatchList({ matches }: Props) {
  if (matches.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 gap-3 px-6">
        <div className="text-5xl">💞</div>
        <h3 className="text-lg font-bold text-gray-700">No matches yet</h3>
        <p className="text-gray-400 text-sm text-center">
          Keep swiping on Discover to find your matches!
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 px-4 pb-4">
      {matches.map((match) => {
        const interests: string[] = JSON.parse(match.interests);
        return (
          <div
            key={match.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100"
          >
            <div className="relative aspect-[3/4]">
              <img
                src={match.photo}
                alt={match.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-3">
                <p className="text-white font-semibold text-sm leading-tight">
                  {match.name}, {match.age}
                </p>
                <p className="text-white/70 text-xs flex items-center gap-0.5 mt-0.5">
                  <MapPin size={10} />
                  {match.city}
                </p>
              </div>
            </div>
            <div className="p-2.5">
              <div className="flex flex-wrap gap-1">
                {interests.slice(0, 2).map((interest) => (
                  <span
                    key={interest}
                    className="text-xs bg-rose-50 text-rose-600 rounded-full px-2 py-0.5"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
