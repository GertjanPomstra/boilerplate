import { useMutation, useQueryClient } from "@tanstack/react-query";
import { doc, updateDoc } from "firebase/firestore";
import { db } from "@/firebase/config";
import { Role } from "@/firebase";
import { enhanceWithToast } from "../enhanceWithToast";

// Base hook without toast enhancement
const useBaseUpdateUserRole = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ uid, role }: { uid: string; role: Role }) => {
      await updateDoc(doc(db, "users", uid), { role });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
  });
};

// Enhanced hook with toast notifications
export const useUpdateUserRole = enhanceWithToast<
  void,
  { uid: string; role: Role }
>(useBaseUpdateUserRole);
