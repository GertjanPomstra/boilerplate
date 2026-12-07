import { FC } from "react";
import { Button } from "../../ui/button";
import { useTranslations } from "@/i18n";
import { Mail, Save, User, X } from "lucide-react";
import { useAuthContext } from "@/context/auth-context";
import { PersonalInformationProps, ProfileInput } from "@/components/profile";
import { useUpdateUserProfile } from "@/lib/hooks/users/useUpdateUserProfile";

export const PersonalInformation: FC<PersonalInformationProps> = (props) => {
  const { displayName, setDisplayName, isEditing, setIsEditing } = props;

  const { t } = useTranslations();
  const { user } = useAuthContext();
  const updateUserProfile = useUpdateUserProfile();

  const handleSave = () => {
    updateUserProfile.mutate(
      { displayName },
      {
        successMessage: t("notifications.profileUpdatedSuccessfully"),
        onSuccess: () => setIsEditing(false),
      }
    );
  };

  const handleCancel = () => {
    setDisplayName(user?.displayName ?? "");
    setIsEditing(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">{t("user.personalInformation")}</h3>
        {!isEditing ? (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsEditing(true)}
          >
            {t("actions.editProfile")}
          </Button>
        ) : (
          <div className="flex space-x-2">
            <Button variant="outline" size="sm" onClick={handleCancel}>
              <X className="mr-2 h-4 w-4" />
              {t("actions.cancel")}
            </Button>
            <Button
              size="sm"
              onClick={handleSave}
              disabled={updateUserProfile.isPending}
            >
              <Save className="mr-2 h-4 w-4" />
              {t("actions.saveChanges")}
            </Button>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProfileInput
          name="displayName"
          title={t("user.displayName")}
          Icon={User}
          value={displayName}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setDisplayName(e.target.value)
          }
          disabled={!isEditing}
        />

        <ProfileInput
          name="email"
          title={t("user.email")}
          Icon={Mail}
          value={user?.email || ""}
          onChange={() => {}}
          disabled
        />
      </div>
    </div>
  );
};
