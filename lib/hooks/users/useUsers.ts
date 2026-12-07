import { useQuery } from "@tanstack/react-query";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/firebase/config";
import { User } from "../types";

/**
 * Hook to fetch all user profiles from the Firestore `users` collection.
 * Only admins are allowed to read the full collection (see firestore.rules).
 */
export const useUsers = (enabled = true) =>
  useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const snapshot = await getDocs(collection(db, "users"));
      return snapshot.docs.map((d) => ({ uid: d.id, ...d.data() }) as User);
    },
    retry: 1,
    enabled,
  });
