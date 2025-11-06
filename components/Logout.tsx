"use client";

import { authClient } from "@/lib/auth-client";
import { IconLogout2 } from "@tabler/icons-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function Logout() {
  const router = useRouter();

  const signOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/");
        },
      },
    });
  };

  return (
    <Button variant="outline" size="sm" onClick={signOut}>
      <IconLogout2 /> Logout
    </Button>
  );
}
