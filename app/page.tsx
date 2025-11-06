import LoginWithGitHub from "@/components/LoginWithGithub";

export default function Home() {
  const session = null;

  if (!session) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center p-12">
        <div className="w-full max-w-md rounded-lg p-8 shadow-lg bg-white border border-gray-200">
          <h1 className="text-xl font-semibold mb-4">Bienvenue</h1>
          <LoginWithGitHub />
        </div>
      </main>
    );
  }
}
