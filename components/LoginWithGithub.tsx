"use client";

import { createAuthClient } from "better-auth/client";
import { IconBrandGithub } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";

const authClient = createAuthClient();

export default function LoginWithGitHub() {
  console.log(process.env.GITHUB_CLIENT_ID);
  const onClick = async () => {
    await authClient.signIn.social({
      provider: "github",
      callbackURL: "/dashboard",
      errorCallbackURL: "/error",
      newUserCallbackURL: "/welcome",
    });
  };

  return (
    <Button variant="outline" size="sm" onClick={onClick}>
      <IconBrandGithub /> Login with GitHub
    </Button>
  );
}
