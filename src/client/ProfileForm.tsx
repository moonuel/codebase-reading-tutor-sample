import React, { useState } from "react";
import { updateProfile } from "./api";
import type { ProfileUpdate } from "../shared/types";

export function ProfileForm() {
  const [form, setForm] = useState<ProfileUpdate>({ displayName: "", bio: "" });
  const [status, setStatus] = useState<string>("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("Saving...");
    try {
      const saved = await updateProfile(form);
      setStatus(`Saved ${saved.displayName}`);
    } catch (error) {
      setStatus(`Save failed: ${(error as Error).message}`);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Display name
        <input
          value={form.displayName}
          onChange={(event) => setForm({ ...form, displayName: event.target.value })}
        />
      </label>
      <label>
        Bio
        <textarea
          value={form.bio}
          onChange={(event) => setForm({ ...form, bio: event.target.value })}
        />
      </label>
      <button type="submit">Save profile</button>
      <p role="status">{status}</p>
    </form>
  );
}
