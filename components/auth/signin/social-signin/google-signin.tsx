import { Button } from "@/components/ui/button";
import { FC } from "react";
import { useGoogleLogin } from "@/firebase/auth/googleLogin";
import { useEmailPasswordLogin } from "@/firebase/auth/emailPasswordLogin";
import { Globe2 } from "lucide-react";
import { useTranslations } from "@/i18n";
import { Spinner } from "@/components/ui/spinner";

export const GoogleSignin: FC = () => {
  const { t } = useTranslations();
  const { googleLogin, isPendingGoogleLogin } = useGoogleLogin();
  const { isPendingEmailPasswordLogin } = useEmailPasswordLogin();

  const isPendingLogin = isPendingEmailPasswordLogin || isPendingGoogleLogin;

  return (
    <Button
      className="w-full"
      type="button"
      variant="secondary"
      onClick={googleLogin}
      disabled={isPendingLogin}
    >
      {isPendingGoogleLogin ? (
        <Spinner className="mr-2" />
      ) : (
        <Globe2 className="mr-2 h-4 w-4" />
      )}
      {t("authentication.signin.withGoogle")}
    </Button>
  );
};
