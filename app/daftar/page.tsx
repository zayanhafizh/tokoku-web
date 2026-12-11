import { Metadata } from "next";
import RegisterForm from "./_components/RegisterForm/RegisterForm";

export const metadata: Metadata = { title: "Daftar" };

export default function RegisterPage() {
  return <RegisterForm />;
}
