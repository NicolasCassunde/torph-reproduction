import { ExampleCopy } from "@/components/ExampleCopy";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex items-center justify-center flex-col h-screen">
      <span className="text-3xl">My Headline</span>
      <ExampleCopy />
    </div>
  );
}
