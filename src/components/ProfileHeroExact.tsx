interface Profile {
  name: string;
  category: string;
  image: string;
}

interface Props {
  profile: Profile;
}

export default function ProfileHeroExact({ profile }: Props) {
  return (
    <div className="relative h-[320px] md:h-[380px] rounded-xl overflow-hidden w-full">
      {/* Background Image */}
      <img
        src={profile.image}
        alt={profile.name}
        className="w-full h-full object-cover"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
        <div className="text-center text-white px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            {profile.name}
          </h1>
          <p className="text-lg md:text-xl">{profile.category}</p>
        </div>
      </div>
    </div>
  );
}
