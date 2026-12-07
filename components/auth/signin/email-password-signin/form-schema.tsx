import { toast } from "@/components/ui/use-toast";
import { errorType } from "@/firebase";
import { useEmailPasswordLogin } from "@/firebase/auth/emailPasswordLogin";
import { useTranslations } from "@/i18n";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

export const useSigninFormSchema = () => {
  const { t } = useTranslations();
  const { emailPasswordLogin } = useEmailPasswordLogin();

  const FormSchemaEmailPassword = z.object({
    email: z
      .string({
        error: t("form.validation.emailRequired"),
      })
      .email({
        error: t("form.validation.emailInvalid"),
      }),
    password: z
      .string({
        error: t("form.validation.passwordRequired"),
      })
      .min(8, {
        error: t("form.validation.passwordTooShort"),
      }),
  });

  const formEmailPassword = useForm<z.infer<typeof FormSchemaEmailPassword>>({
    resolver: zodResolver(FormSchemaEmailPassword),
    defaultValues: { email: "", password: "" },
  });

  async function onSubmitEmailPasswordLogin(
    data: z.infer<typeof FormSchemaEmailPassword>
  ) {
    try {
      emailPasswordLogin(data.email, data.password);
    } catch (err) {
      const error = err as errorType;
      console.error(error);
      toast({
        title: t("authentication.signin.failed"),
        description: error?.message as string,
      });
    }
  }

  return { formEmailPassword, onSubmitEmailPasswordLogin };
};
