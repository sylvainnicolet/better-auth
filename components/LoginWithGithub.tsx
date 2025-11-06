"use client";

import { IconBrandGithub } from "@tabler/icons-react";

import { Button } from "@/components/ui/button";

export default function LoginWithGitHub() {
  const onClick = async () => {
    console.log("Login with GitHub clicked");
  };

  return (
    <Button variant="outline" size="sm" onClick={onClick}>
      <IconBrandGithub /> Login with GitHub
    </Button>
  );
}
