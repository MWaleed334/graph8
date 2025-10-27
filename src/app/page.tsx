"use client";

import React, { useState } from "react";
import MainLayout from "@/components/layout/main-layout";
import SequencesTabs from "@/components/sequences/sequences-tabs";
import SequencesTable from "@/components/sequences/sequences-table";
import { useSequences } from "@/hooks/use-sequences";

export default function Home() {
  const [activeTab, setActiveTab] = useState("personal");
  const { data: sequences, isLoading, error } = useSequences();

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex h-full items-center justify-center bg-[#0a0a0f]">
          <div className="text-zinc-500">Loading sequences...</div>
        </div>
      </MainLayout>
    );
  }

  if (error) {
    return (
      <MainLayout>
        <div className="flex h-full items-center justify-center bg-[#0a0a0f]">
          <div className="text-red-500">Failed to load sequences</div>
        </div>
      </MainLayout>
    );
  }

  const personalSequences = sequences?.filter((seq) => seq.owner === "You") || [];
  const teamSequences = sequences?.filter((seq) => seq.owner !== "You") || [];

  const displayedSequences =
    activeTab === "personal" ? personalSequences : teamSequences;

  return (
    <MainLayout>
      <div className="flex h-full flex-col bg-[#0a0a0f]">
        <div className="px-6 bg-[#0a0a0f] ">
          <SequencesTabs
            activeTab={activeTab}
            onTabChange={setActiveTab}
            personalCount={personalSequences.length}
            teamCount={teamSequences.length}
          />
        </div>
        <div className="flex-1 px-3 overflow-hidden">
          <SequencesTable data={displayedSequences} />
        </div>
      </div>
    </MainLayout>
  );
}