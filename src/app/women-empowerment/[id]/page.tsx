"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import Navbar from "@/components/Navbar";
import Breadcrumbs from "@/components/Breadcrumbs";
import ProfileHeader from "@/components/ProfileHeader";   // <-- important (1st section)
import ServicesSection from "@/components/ServicesSection";
import WorkSamples from "@/components/WorkSamples";
import PricingSection from "@/components/PricingSection";
import TestimonialsSection from "@/components/TestimonialsSection";

interface Profile {
  id: number;
  name: string;
  category: string;
  tagline: string;
  subtitle: string;
  description: string;
  certifications: string[];
  image: string;
}

export default function ProfessionalDetailsPage() {
  const { id } = useParams();
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    async function loadProfile() {
      try {
        const res = await fetch("/data/professionals.json");
        const all: Profile[] = await res.json();

        const found = all.find((p) => String(p.id) === String(id));
        setProfile(found || all[0]);
      } catch {
        setProfile({
          id: 1,
          name: "Priya Sharma",
          category: "Design",
          tagline: "Creative. Passionate. Innovative.",
          subtitle: "Graphic Designer",
          description:
            "A passionate, creative graphic designer specializing in branding, illustrations & social media content.",
          certifications: [
            "Diploma in Graphic Design | NID Ahmedabad",
            "Adobe Certified Expert (Ps, Ai)",
          ],
          image: "/fallback-profile.png",
        });
      }
    }

    loadProfile();
  }, [id]);

  if (!profile) return null;

  return (
    <>
      <Navbar />
      <Breadcrumbs />

      <ProfileHeader profile={profile} />

      <ServicesSection />
      <WorkSamples />
      <PricingSection />
      <TestimonialsSection />
    </>
  );
}
