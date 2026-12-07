import { useToast } from "@/components/ui/use-toast";
import { errorType } from "@/firebase";
import { UseMutationResult } from "@tanstack/react-query";

type MutationOptions = {
  successMessage?: string | ((data: any) => string);
  errorMessage?: string;
  onSuccess?: (data: any) => void;
  onError?: (error: Error) => void;
  onSettled?: () => void;
};

/**
 * Enhances a mutation hook with toast notifications.
 * Supports both hooks that accept a token argument and hooks that use internal
 * auth context (no argument). Pass the token when calling the enhanced hook
 * only if the underlying hook requires it.
 * @param useMutationHook The original mutation hook to enhance
 * @returns An enhanced mutation hook with built-in toast handling
 */
export function enhanceWithToast<
  TData,
  TVariables,
  TError = Error,
  TContext = unknown
>(
  useMutationHook: (
    token?: string
  ) => UseMutationResult<TData, TError, TVariables, TContext>
) {
  return (token?: string) => {
    const { toast } = useToast();
    const mutation = useMutationHook(token);

    const enhancedMutate = (
      variables: TVariables,
      options?: MutationOptions
    ) => {
      return mutation.mutate(variables, {
        onSuccess: (data) => {
          if (options?.successMessage) {
            toast({
              title: "Success",
              description:
                typeof options.successMessage === "function"
                  ? options.successMessage(data)
                  : options.successMessage,
            });
          }
          if (options?.onSuccess) options.onSuccess(data);
        },
        onError: (err) => {
          const error = err as errorType;
          toast({
            title: "Error",
            description:
              error.message || options?.errorMessage || "An error occurred",
            variant: "destructive",
          });
          if (options?.onError) options.onError(error);
        },
        onSettled: options?.onSettled,
      });
    };

    return {
      ...mutation,
      mutate: enhancedMutate,
      mutateAsync: mutation.mutateAsync, // Keep the original mutateAsync
    };
  };
}
