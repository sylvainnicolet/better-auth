"use client";

import { authClient } from "@/lib/auth-client";
import LoginWithGitHub from "@/components/LoginWithGithub";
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

  if (isPending) return <p>Chargement…</p>;

  if (!session) {
    return (
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Connexion</CardTitle>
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
        <CardTitle>Bienvenue, {session.user?.name || "utilisateur"} !</CardTitle>
        <CardDescription>Vous êtes connecté avec succès.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="mb-4">Détails de votre session :</p>
        <pre className="bg-gray-100 p-4 rounded text-sm overflow-x-auto">
          {JSON.stringify(session, null, 2)}
        </pre>
      </CardContent>
    </Card>
  );
}
