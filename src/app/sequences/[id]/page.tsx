"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import MainLayout from "@/components/layout/main-layout";
import { 
  ArrowLeft, 
  Play, 
  Copy, 
  RefreshCw, 
  Users, 
  TrendingUp, 
  PauseCircle, 
  CheckCircle2,
  Circle
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useSequenceById } from "@/hooks/use-sequences";

export default function SequenceDetailPage({ params }: { params: { id: string } }) {
const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");
  const { id } = params;
  const { data: sequence, isLoading, error } = useSequenceById(id);

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error loading sequence</div>;
  if (!sequence) return <div>No sequence found</div>;

  const tabs = [
    "Overview",
    "Contacts",
    "Steps",
    "Channels",
    "Agents",
    "Events",
    "Reports",
    "Settings",
  ];

  return (
    <MainLayout>
      <div className="flex flex-col h-full bg-[#0a0a0f]">
        <div className="border-b border-zinc-800/50 px-6">
          <div className="flex items-center gap-6">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab.toLowerCase())}
                className={`px-1 py-3 text-sm font-medium transition-colors relative ${
                  activeTab === tab.toLowerCase()
                    ? "text-foreground"
                    : "text-zinc-500 hover:text-foreground"
                }`}
              >
                {tab}
                {activeTab === tab.toLowerCase() && (
                  <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
                )}
              </button>
            ))}
          </div>
        </div>

        <div className="border-b border-zinc-800/50 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => router.push("/")}
                className="p-2 hover:bg-zinc-800 rounded-md transition-colors"
              >
                <ArrowLeft className="h-4 w-4 text-zinc-400" />
              </button>
              <h1 className="text-xl font-semibold text-foreground">
                {sequence?.name}
              </h1>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-zinc-900 rounded-md">
                <Circle className="h-2 w-2 fill-zinc-500 text-zinc-500" />
                <span className="text-sm text-zinc-400">{sequence?.status}</span>
              </div>
              <Button
                variant="outline"
                className="gap-2 bg-transparent border-zinc-700 text-foreground hover:bg-zinc-800"
              >
                <Play className="h-4 w-4" />
                Go Live
              </Button>
              <Button
                variant="outline"
                className="gap-2 bg-transparent border-zinc-700 text-foreground hover:bg-zinc-800"
              >
                <Copy className="h-4 w-4" />
                Duplicate
              </Button>
              <Button
                variant="outline"
                className="gap-2 bg-transparent border-zinc-700 text-foreground hover:bg-zinc-800"
              >
                <RefreshCw className="h-4 w-4" />
                Refresh
              </Button>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-auto p-6">
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">
              Sequence Progress
            </h2>
            <div className="grid grid-cols-4 gap-4">
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#a855f7]/10 rounded-lg">
                      <Users className="h-5 w-5 text-[#a855f7]" />
                    </div>
                    <span className="text-sm font-medium text-zinc-400">
                      Contacts
                    </span>
                  </div>
                  <span className="text-2xl font-semibold text-foreground">{sequence?.contacts}</span>
                </div>
              </div>

              <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#a855f7]/10 rounded-lg">
                      <TrendingUp className="h-5 w-5 text-[#a855f7]" />
                    </div>
                    <span className="text-sm font-medium text-zinc-400">
                      Active
                    </span>
                  </div>
                  <span className="text-2xl font-semibold text-foreground">0</span>
                </div>
              </div>

              <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#a855f7]/10 rounded-lg">
                      <PauseCircle className="h-5 w-5 text-[#a855f7]" />
                    </div>
                    <span className="text-sm font-medium text-zinc-400">
                      Paused
                    </span>
                  </div>
                  <span className="text-2xl font-semibold text-foreground">0</span>
                </div>
              </div>

              <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-[#a855f7]/10 rounded-lg">
                      <CheckCircle2 className="h-5 w-5 text-[#a855f7]" />
                    </div>
                    <span className="text-sm font-medium text-zinc-400">
                      Steps
                    </span>
                  </div>
                  <span className="text-2xl font-semibold text-foreground">{sequence?.steps}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Steps</h2>
            <div className="border border-dashed border-zinc-700 rounded-lg p-6">
              <div className="bg-zinc-900/50 border border-zinc-800 rounded-lg p-4 max-w-md">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-base font-medium text-foreground">Phone</h3>
                  <span className="text-xs text-zinc-500">Not started</span>
                </div>

                <div className="mb-3">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-zinc-500">Progress</span>
                    <span className="text-zinc-400">0%</span>
                  </div>
                  <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div className="h-full bg-[#a855f7] w-0"></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-500">Contacts</span>
                    <span className="text-sm font-medium text-foreground">{sequence?.contacts}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-500">Scheduled</span>
                    <span className="text-sm font-medium text-foreground">0</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-500">Sent</span>
                    <span className="text-sm font-medium text-cyan-400">0</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-zinc-500">Failed</span>
                    <span className="text-sm font-medium text-red-400">0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6">
            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Sequence Details
              </h2>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-zinc-500 mb-1">Mailboxes</p>
                  <p className="text-sm text-zinc-400">{sequence?.mailboxes}</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">Agents</h2>
              <div className="space-y-2">
                <p className="text-xs text-zinc-500 mb-2">Campaign Agent</p>
                <div className="flex items-center gap-2">
                  <div className="h-5 w-5 bg-[#a855f7] rounded flex items-center justify-center">
                    <Users className="h-3 w-3 text-white" />
                  </div>
                  <span className="text-sm text-[#a855f7]">Cal Test 2</span>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Email Handling Options
              </h2>
              <div className="space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-[#a855f7] focus:ring-[#a855f7] focus:ring-offset-0"
                  />
                  <span className="text-sm text-zinc-400">
                    Mark contact as finished after reply
                  </span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="h-4 w-4 rounded border-zinc-700 bg-zinc-900 text-[#a855f7] focus:ring-[#a855f7] focus:ring-offset-0"
                  />
                  <span className="text-sm text-zinc-400">
                    Shared with organization team
                  </span>
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}