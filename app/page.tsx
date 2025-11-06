"use client";

import { authClient } from "@/lib/auth-client";
import LoginWithGitHub from "@/components/LoginWithGithub";
import Logout from "@/components/Logout";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  const { data: session, isPending } = authClient.useSession();

  if (isPending) return <p>Loading…</p>;

  if (!session) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Login</CardTitle>
        </CardHeader>
        <CardFooter>
          <LoginWithGitHub />
        </CardFooter>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Welcome, {session.user?.name || "utilisateur"} !</CardTitle>
        <CardDescription>You are successfully logged in.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-4">Your session data:</p>
        <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
          {JSON.stringify(session, null, 2)}
        </pre>
      </CardContent>
      <CardFooter>
        <Logout></Logout>
      </CardFooter>
    </Card>
  );
}
