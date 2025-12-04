interface Profile {
  description: string;
  certifications: string[];
}

interface Props {
  profile: Profile;
}

export default function ProfileBody({ profile }: Props) {
  return (
    <div className="p-6">
      <p className="mb-4">{profile.description}</p>
      <h2 className="text-xl font-semibold mb-2">Certifications</h2>
      <ul className="list-disc list-inside">
        {profile.certifications.map((cert, index) => (
          <li key={index}>{cert}</li>
        ))}
      </ul>
    </div>
  );
}
