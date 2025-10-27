import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Sequence } from "@/lib/dummy-data";

const fetchSequences = async (): Promise<Sequence[]> => {
  const response = await fetch("/api/sequences");
  if (!response.ok) {
    throw new Error("Failed to fetch sequences");
  }
  return response.json();
};

export const useSequences = () => {
  return useQuery({
    queryKey: ["sequences"],
    queryFn: fetchSequences,
    staleTime: 30000,
    refetchOnWindowFocus: false,
  });
};

const fetchSequenceById = async (id: string): Promise<Sequence> => {
  const response = await fetch(`/api/sequences/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch sequence");
  }
  return response.json();
};

export const useSequenceById = (id: string) => {
  return useQuery({
    queryKey: ["sequence", id],
    queryFn: () => fetchSequenceById(id),
    enabled: !!id, 
    staleTime: 30000,
    refetchOnWindowFocus: false,
  });
};

export const useCreateSequence = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newSequence: Omit<Sequence, "id">) => {
      const response = await fetch("/api/sequences", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newSequence),
      });

      if (!response.ok) {
        throw new Error("Failed to create sequence");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["sequences"] });
    },
  });
};
