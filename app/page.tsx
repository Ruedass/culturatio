"use client";
import { useState, useEffect } from "react";
import type { UserProfile } from "@/types";
import ProfileSetup from "@/components/ProfileSetup";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem("cultural-profile");
    if (saved) setProfile(JSON.parse(saved));
    setHydrated(true);
  }, []);

  const handleSave = (p: UserProfile) => {
    localStorage.setItem("cultural-profile", JSON.stringify(p));
    setProfile(p);
  };

  if (!hydrated) return null;
  if (!profile) return <ProfileSetup onSave={handleSave} />;
  return <Dashboard profile={profile} onEditProfile={() => setProfile(null)} />;
}
