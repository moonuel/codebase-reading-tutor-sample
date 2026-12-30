import type { Profile, ProfileUpdate } from "../../shared/types";

const profiles = new Map<string, Profile>();
const activeProfileId = "current";

export async function saveProfile(update: ProfileUpdate): Promise<Profile> {
  const existing = profiles.get(activeProfileId);
  const saved: Profile = {
    id: existing?.id ?? activeProfileId,
    ...update,
    updatedAt: new Date().toISOString(),
  };
  profiles.set(saved.id, saved);
  return saved;
}

export async function loadProfile(): Promise<Profile | undefined> {
  return profiles.get(activeProfileId);
}

export function resetStore(): void {
  profiles.clear();
}
