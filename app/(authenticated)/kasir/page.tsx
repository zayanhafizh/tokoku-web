import { Metadata } from "next";
import PosView from "./_components/PosView/PosView";

export const metadata: Metadata = { title: "Kasir" };

export default function PosPage() {
  return <PosView />;
}
