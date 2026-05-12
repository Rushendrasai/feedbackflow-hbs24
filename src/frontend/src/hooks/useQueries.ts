import { createActor } from "@/backend";
import type { FeedbackEntry } from "@/backend";
import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

export type { FeedbackEntry };

export function useGetAllFeedback() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<FeedbackEntry[]>({
    queryKey: ["feedback"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllFeedback();
    },
    enabled: !!actor && !isFetching,
  });
}

export interface SubmitFeedbackInput {
  starRating: number;
  npsScore: number;
  category: string;
  comment: string;
  contactOk: boolean;
}

export function useSubmitFeedback() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (input: SubmitFeedbackInput) => {
      if (!actor) throw new Error("Actor not ready");
      const date = new Date().toISOString().split("T")[0];
      return actor.submitFeedback(
        BigInt(input.starRating),
        BigInt(input.npsScore),
        input.category,
        input.comment,
        input.contactOk,
        date,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["feedback"] });
    },
  });
}
