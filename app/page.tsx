import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Button variant="outline" className="mb-4">
          Hello World
        </Button>
        <h1 className="text-5xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-7xl">
          Create <span className="text-blue-600">Next.js</span> Apps with{" "}
          <span className="text-blue-600">Tailwind CSS</span>
        </h1>
        <p className="mt-6 text-lg text-gray-700 dark:text-gray-300">
          A starter template for building Next.js applications with Tailwind CSS.
        </p>
      </main>
    </div>
  );
}
