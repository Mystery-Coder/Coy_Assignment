import { MapPin, GraduationCap } from "lucide-react";
import { Profile } from "@/lib/types";

interface Props {
  profile: Profile;
}

export default function ProfileCard({ profile }: Props) {
  const interests: string[] = JSON.parse(profile.interests);

  return (
    <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-xl select-none">
      {/* Full-bleed photo */}
      <img
        src={profile.photo}
        alt={profile.name}
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />

      {/* Profile info */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h2 className="text-white text-2xl font-bold leading-tight">
          {profile.name}, {profile.age}
        </h2>

        <div className="flex flex-wrap items-center gap-x-3 mt-1 mb-2.5">
          <span className="flex items-center gap-1 text-white/70 text-sm">
            <MapPin size={12} />
            {profile.city}
          </span>
          {profile.college && (
            <span className="flex items-center gap-1 text-white/70 text-sm">
              <GraduationCap size={12} />
              {profile.college}
            </span>
          )}
        </div>

        <p className="text-white/85 text-sm leading-snug mb-3 line-clamp-2">
          {profile.bio}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {interests.slice(0, 4).map((interest) => (
            <span
              key={interest}
              className="px-2.5 py-0.5 bg-white/20 backdrop-blur-sm rounded-full text-white text-xs font-medium"
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
