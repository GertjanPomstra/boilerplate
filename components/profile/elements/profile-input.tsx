import { FC } from "react";
import { Input } from "../../ui/input";
import { ProfileInputProps } from "@/components/profile";

export const ProfileInput: FC<ProfileInputProps> = (props) => {
  const { name, title, Icon, value, onChange, disabled } = props;

  return (
    <div className="space-y-2">
      <label htmlFor={name} className="text-sm font-medium flex items-center">
        <Icon className="mr-2 h-4 w-4" />
        {title}
      </label>
      <Input
        id={name}
        name={name}
        value={value as string}
        onChange={onChange}
        disabled={disabled}
      />
    </div>
  );
};
