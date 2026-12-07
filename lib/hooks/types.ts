import { Role } from "@/firebase";

export type User = {
  uid: string;
  email: string;
  displayName?: string;
  role: Role;
};
