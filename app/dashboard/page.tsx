import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Logout from "@/components/Logout";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";

export default async function DashboardPage() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/");

  return (
    <Card className="w-full max-w-2xl">
      <CardHeader>
        <CardTitle>Welcome to your dashboard!</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This is a protected dashboard page.</p>
      </CardContent>
      <CardFooter>
        <Logout></Logout>
      </CardFooter>
    </Card>
  );
}
