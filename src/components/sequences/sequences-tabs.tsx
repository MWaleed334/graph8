"use client";

import { Plus, Settings } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";

interface SequencesTabsProps {
  activeTab: string;
  onTabChange: (value: string) => void;
  personalCount: number;
  teamCount: number;
}

const SequencesTabs = ({
  activeTab,
  onTabChange,
  personalCount,
  teamCount,
}: SequencesTabsProps) => {
  return (
    <div className="flex justify-between mb-5">
      <div className="flex items-center">
      <button
        onClick={() => onTabChange("personal")}
        className={`px-4 py-3 text-sm font-medium transition-colors relative ${
          activeTab === "personal"
            ? "text-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        Personal Sequences ({personalCount})
        {activeTab === "personal" && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
        )}
      </button>
      <button
        onClick={() => onTabChange("team")}
        className={`px-4 py-3 text-sm font-medium transition-colors relative ${
          activeTab === "team"
            ? "text-foreground"
            : "text-muted-foreground hover:text-foreground"
        }`}
      >
        Team Sequences ({teamCount})
        {activeTab === "team" && (
          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
        )}
      </button>
    </div>
       <div className="flex items-center justify-between gap-4 px-6 py-4">
              <div className="flex items-center gap-3">
                <button className="p-2 hover:bg-accent border bg-gray-900 rounded-md transition-colors">
                  <Settings className="h-4 w-4 text-muted-foreground" />
                </button>
              </div>
              <Button className="hover:bg-[#a855f7] bg-[#9333ea] text-white gap-2 h-9 text-sm font-medium">
                    <Plus className="h-4 w-4" />
                     Create Sequence
              </Button>
            </div>
    </div>
    
  );
};

export default SequencesTabs;