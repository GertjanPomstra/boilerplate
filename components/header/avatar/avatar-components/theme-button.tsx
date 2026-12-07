import { Button } from "@/components/ui/button";
import { Theme, useTheme } from "@/context/theme-context";
import { Moon, Sun } from "lucide-react";
import { FC } from "react";
import { useCookieState } from "@/lib/hooks/cookies/useCookieState";
import { COOKIE } from "@/lib/cookies/names";

export const ThemeButton: FC = () => {
  const { theme, setTheme } = useTheme();
  const [, setThemeCookie] = useCookieState<Theme>(COOKIE.THEME, theme);

  const changeTheme = (next: Theme) => {
    setTheme(next);
    setThemeCookie(next);
  };

  if (theme === "light") {
    return (
      <Button onClick={() => changeTheme("dark")} variant="outline" size="icon">
        <Moon />
      </Button>
    );
  }

  return (
    <Button onClick={() => changeTheme("light")} variant="outline" size="icon">
      <Sun />
    </Button>
  );
};
