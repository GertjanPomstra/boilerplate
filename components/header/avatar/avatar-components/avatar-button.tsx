"use client";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { useAuthContext } from "@/context/auth-context";
import { FC } from "react";

export const AvatarButton: FC = () => {
  const { user } = useAuthContext();

  if (!user) return;

  return (
    <Avatar className="border-2 cursor-pointer hover:ring-2 hover:ring-blue-500 transition-all">
      <AvatarFallback className="uppercase font-bold bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
        {user.email?.charAt(0)}
        {user.email?.charAt(1)}
      </AvatarFallback>
    </Avatar>
  );
};
