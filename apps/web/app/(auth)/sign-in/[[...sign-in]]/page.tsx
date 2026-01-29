import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-cream-100 bg-grid">
      <SignIn
        appearance={{
          elements: {
            rootBox: "mx-auto",
            card: "shadow-md border border-stone-200 bg-white",
            headerTitle: "text-stone-900",
            headerSubtitle: "text-stone-500",
            formButtonPrimary:
              "bg-stone-800 hover:bg-stone-900 text-white",
            footerActionLink: "text-accent-600 hover:text-accent-700",
          },
        }}
      />
    </div>
  );
}
