import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { useEmailPasswordLogin } from "@/firebase/auth/emailPasswordLogin";
import { useTranslations } from "@/i18n";
import { FC } from "react";
import { useSigninFormSchema } from "./form-schema";
import { useGoogleLogin } from "@/firebase/auth/googleLogin";
import { Spinner } from "@/components/ui/spinner";
import { Label } from "@/components/ui/label";
import { redirect } from "next/navigation";

export const SigninForm: FC = () => {
  const { t, locale } = useTranslations();
  const { isPendingGoogleLogin } = useGoogleLogin();
  const { isPendingEmailPasswordLogin, errorEmailPasswordLogin } =
    useEmailPasswordLogin();
  const { formEmailPassword, onSubmitEmailPasswordLogin } =
    useSigninFormSchema();

  const isPendingLogin = isPendingEmailPasswordLogin || isPendingGoogleLogin;

  return (
    <Form {...formEmailPassword}>
      <form
        className="w-full space-y-6"
        onSubmit={formEmailPassword.handleSubmit(onSubmitEmailPasswordLogin)}
      >
        <FormField
          control={formEmailPassword.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <div className="flex justify-between items-center h-5 mb-1"><FormLabel>{t("form.labels.email")}</FormLabel>
              <FormMessage /></div>
              <FormControl>
                <Input placeholder={t("form.placeholders.email")} {...field} />
              </FormControl>
            </FormItem>
          )}
        />
        <FormField
          control={formEmailPassword.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <div className="flex justify-between items-center h-5 mb-1"><FormLabel>{t("form.labels.password")}</FormLabel>
              <FormMessage /></div>
              <FormControl>
                <Input
                  type="password"
                  placeholder={t("form.placeholders.enterPassword")}
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />
        <Button className="w-full" type="submit" disabled={isPendingLogin}>
          {isPendingLogin && <Spinner className="mr-2" />}
          {t("actions.signIn")}
        </Button>
        <Button className="w-full" variant="outline" type="button" disabled={isPendingLogin} onClick={() => {redirect("/auth/forgot-password");}}>
          {t("authentication.signin.forgotPassword")}
        </Button>
        {/* {errorEmailPasswordLogin && (
          <Label className="text-red-500 text-center text-sm block mt-4 font-semibold">
            {errorEmailPasswordLogin === "auth/invalid-login-credentials" &&
              t("authentication.signin.invalidEmailOrPassword")}
          </Label> */}
          {/* <ToastMessage>{({
            title: t("authentication.signin.invalidEmailOrPassword"),
            description: t("authentication.signin.invalidEmailOrPassword"),
            variant: "destructive",
          }}</ToastMessage>
        )} */}
      </form>
    </Form>
  );
};
