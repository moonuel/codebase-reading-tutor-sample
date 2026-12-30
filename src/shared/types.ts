export interface ProfileUpdate {
  displayName: string;
  bio: string;
}

export interface Profile extends ProfileUpdate {
  id: string;
  updatedAt: string;
}
