import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import Logout from "@/components/Logout";

export default async function DashboardPage() {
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
