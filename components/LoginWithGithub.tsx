"use client";

import { createAuthClient } from "better-auth/client";
import { IconBrandGithub } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";

const authClient = createAuthClient();

export default function LoginWithGitHub() {
  const onClick = async () => {
    await authClient.signIn.social({
      provider: "github",
      callbackURL: "",
      errorCallbackURL: "/error",
      newUserCallbackURL: "",
    });
  };

  return (
    <Button variant="outline" size="sm" onClick={onClick}>
      <IconBrandGithub /> Login with GitHub
    </Button>
  );
}
