import { Router, type Request, type Response } from "express";
import type { ProfileUpdate } from "../../shared/types";
import { updateProfileRecord } from "../services/profileService";

export const profileRouter = Router();

export async function updateProfileHandler(req: Request, res: Response): Promise<void> {
  const update = req.body as ProfileUpdate;

  if (
    !update ||
    typeof update.displayName !== "string" ||
    typeof update.bio !== "string"
  ) {
    res.status(400).json({ error: "displayName and bio must be strings" });
    return;
  }

  const profile = await updateProfileRecord(update);
  res.status(200).json(profile);
}

profileRouter.put("/api/profile", updateProfileHandler);
