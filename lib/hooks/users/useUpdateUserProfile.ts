import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateProfile } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";
import { auth, db } from "@/firebase/config";
import { enhanceWithToast } from "../enhanceWithToast";

type UserProfileData = {
  displayName: string;
};

const useBaseUpdateUserProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ displayName }: UserProfileData) => {
      const user = auth.currentUser;
      if (!user) throw new Error("Not signed in");

      await updateProfile(user, { displayName });
      await updateDoc(doc(db, "users", user.uid), { displayName });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};

export const useUpdateUserProfile = enhanceWithToast<void, UserProfileData>(
  useBaseUpdateUserProfile
);
