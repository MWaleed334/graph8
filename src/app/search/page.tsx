"use client";

import React from "react";
import MainLayout from "@/components/layout/main-layout";
import { Button } from "@/components/ui/button";
import { ArrowLeftIcon, SearchIcon } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Search() {
  const router = useRouter();

  return (
    <MainLayout>
      <div className="flex h-full items-center justify-center">
        <div className="flex flex-col items-center gap-6 text-center">
          <h1 className="text-2xl font-bold text-white">This is Search Page</h1>
          <Button
            onClick={() => router.push("/")}
            className="flex items-center gap-2 bg-[#9333ea] hover:bg-[#a855f7] text-white px-4 py-2 rounded-md transition-colors"
          >
            <ArrowLeftIcon className="h-4 w-4" />
            Go Back to Sequencer
          </Button>
        </div>
      </div>
    </MainLayout>
  );
}
