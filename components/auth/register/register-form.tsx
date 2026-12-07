import { FC } from "react";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "../../ui/form";
import { Input } from "../../ui/input";
import { Button } from "../../ui/button";
import { useTranslations } from "@/i18n";
import { useEmailPasswordRegistration } from "@/firebase/auth/emailPasswordRegistration";
import { useRegisterFormSchema } from "./form-schema";
import { Spinner } from "@/components/ui/spinner";
import { Label } from "@/components/ui/label";

export const RegisterForm: FC = () => {
  const { t } = useTranslations();
  const { isPendingEmailPasswordRegistration, errorEmailPasswordRegistration } =
    useEmailPasswordRegistration();
  const { formEmailPassword, onSubmitEmailPasswordRegistration } =
    useRegisterFormSchema();

  return (
    <Form {...formEmailPassword}>
      <form
        className="w-full space-y-6"
        onSubmit={formEmailPassword.handleSubmit(
          onSubmitEmailPasswordRegistration
        )}
      >
        <FormField
          control={formEmailPassword.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("form.labels.email")}</FormLabel>
              <FormControl>
                <Input placeholder={t("form.placeholders.email")} {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={formEmailPassword.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("form.labels.password")}</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder={t("form.placeholders.enterPassword")}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={formEmailPassword.control}
          name="repassword"
          render={({ field }) => (
            <FormItem>
              <FormLabel>{t("form.labels.confirmPassword")}</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder={t(
                    "form.placeholders.confirmPasswordPlaceholder"
                  )}
                  {...field}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <div className="text-xs text-muted-foreground mb-2">
          {t("authentication.register.passwordRequirements")}
        </div>
        <Button
          className="w-full"
          type="submit"
          disabled={isPendingEmailPasswordRegistration}
        >
          {isPendingEmailPasswordRegistration && (
            <Spinner className="mr-2" />
          )}
          {t("actions.register")}
        </Button>
        {errorEmailPasswordRegistration && (
          <Label className="text-red-500 text-center text-sm block mt-4 font-semibold">
            {errorEmailPasswordRegistration === "auth/email-already-in-use" &&
              t("authentication.register.userAlreadyExists")}
          </Label>
        )}
      </form>
    </Form>
  );
};
