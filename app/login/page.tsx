import { Metadata } from "next";
import { Suspense } from "react";
import LoginForm from "./_components/LoginForm/LoginForm";

export const metadata: Metadata = { title: "Masuk" };

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  );
}
