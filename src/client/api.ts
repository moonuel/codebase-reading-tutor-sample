import type { Profile, ProfileUpdate } from "../shared/types";

export async function updateProfile(update: ProfileUpdate): Promise<Profile> {
  const response = await fetch("/api/profile", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(update),
  });

  if (!response.ok) {
    throw new Error(`Profile update failed with status ${response.status}`);
  }

  return (await response.json()) as Profile;
}
