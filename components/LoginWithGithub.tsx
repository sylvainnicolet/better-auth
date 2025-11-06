"use client";

export default function LoginWithGitHub() {
  const onClick = async () => {
    console.log("Login with GitHub clicked");
  };

  return (
    <button onClick={onClick} className="rounded-md border px-3 py-2 text-sm font-medium">
      Login with GitHub
    </button>
  );
}
