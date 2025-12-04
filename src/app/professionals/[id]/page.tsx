"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProfileHeader from "@/components/ProfileHeader";
import ServicesSection from "@/components/ServicesSection";
import WorkSamples from "@/components/WorkSamples";

interface ProfessionalProfile {
  id: number;
  name: string;
  category: string;
  subtitle: string;
  tagline?: string;
  description: string;
  certifications?: string[];
  image: string;
}

export default function ProfessionalDetailsPage() {
  const params = useParams();
  const id = params?.id;

  const [profile, setProfile] = useState<ProfessionalProfile | null>(null);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch("/data/professionals.json");
        const data = await res.json();

        const found =
          data.find((p: { id: number | string }) => String(p.id) === String(id)) || data[0];

        setProfile(found);
      } catch (error) {
        // fallback sample data
        setProfile({
          id: 1,
          name: "Priya Sharma",
          subtitle: "Graphic Designer",
          category: "Design",
          tagline: "Creative. Passionate. Skilled.",
          description:
            "A passionate graphic designer specializing in branding, illustrations & digital content creation.",
          certifications: [
            "Diploma in Graphic Design | NID Ahmedabad",
            "Adobe Certified Expert: Photoshop, Illustrator"
          ],
          image: "/fallback-profile.png"
        });
      }
    }

    load();
  }, [id]);

  if (!profile) {
    return <div className="p-6">Loading profile...</div>;
  }

  return (
    <>
      <Navbar />
      <Breadcrumbs />

      <ProfileHeader profile={profile} />

      <ServicesSection  />

      <WorkSamples />

    </>
  );
}
