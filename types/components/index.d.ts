declare module "@/components/profile" {
  export interface ProfileInputProps {
    name: string;
    title: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    disabled: boolean;
    Icon?: ForwardRefExoticComponent<
      Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
    >;
    text?: string;
  }

  export interface PersonalInformationProps {
    displayName: string;
    setDisplayName: Dispatch<SetStateAction<string>>;
    isEditing: boolean;
    setIsEditing: Dispatch<SetStateAction<boolean>>;
  }

  export interface AccountInformationProps {
    role: string;
    accountCreated?: string;
    lastSignin?: string;
  }

  export const PersonalInformation: FC<PersonalInformationProps>;
  export const ProfileInput: FC<ProfileInputProps>;
  export const AccountInformation: FC<AccountInformationProps>;
}

declare module "@/components/users/role-select" {
  import { ChangeEventHandler } from "react";

  export interface RoleSelectProps {
    value: string;
    onChange: ChangeEventHandler<HTMLSelectElement>;
  }

  export const allowedRoles: string[];
  export const RoleSelect: FC<RoleSelectProps>;
}
