import { toast } from "@/components/ui/use-toast";
import { useEmailPasswordRegistration } from "@/firebase/auth/emailPasswordRegistration";
import { useTranslations } from "@/i18n";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import * as z from "zod";

export const useRegisterFormSchema = () => {
  const { t, locale } = useTranslations();
  const router = useRouter();
  const { emailPasswordRegistration } = useEmailPasswordRegistration();

  const FormSchemaEmailPassword = z
    .object({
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
        })
        .regex(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).+$/,
          {
            error: t("form.validation.passwordMustBeStrong"),
          }
        ),
      repassword: z.string({
        error: t("form.validation.passwordRequired"),
      }),
    })
    .refine((data) => data.password === data.repassword, {
      error: t("form.validation.passwordsMismatch"),
      path: ["repassword"],
    });

  const formEmailPassword = useForm<z.infer<typeof FormSchemaEmailPassword>>({
    resolver: zodResolver(FormSchemaEmailPassword),
    defaultValues: { email: "", password: "", repassword: "" },
  });

  async function onSubmitEmailPasswordRegistration(
    data: z.infer<typeof FormSchemaEmailPassword>
  ) {
    try {
      await emailPasswordRegistration(data.email, data.password);
      toast({
        title: t("authentication.register.success"),
        description: t("authentication.register.signInWithYourNewAccount"),
      });
      router.push(`${locale}/auth/signin`);
    } catch (error) {
      console.error(error);
    }
  }

  return { formEmailPassword, onSubmitEmailPasswordRegistration };
};
