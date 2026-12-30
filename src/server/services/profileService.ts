import type { Profile, ProfileUpdate } from "../../shared/types";
import { saveProfile } from "../persistence/profileRepository";

export async function updateProfileRecord(update: ProfileUpdate): Promise<Profile> {
  const normalized: ProfileUpdate = {
    displayName: update.displayName.trim(),
    bio: update.bio.trim(),
  };

  if (normalized.displayName.length === 0) {
    throw new Error("displayName must not be blank");
  }

  return saveProfile(normalized);
}
