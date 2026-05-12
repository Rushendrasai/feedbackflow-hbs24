import type { backendInterface } from "../backend";

export const mockBackend: backendInterface = {
  getAllFeedback: async () => [
    {
      id: BigInt(2),
      date: "2026-05-11",
      starRating: BigInt(4),
      npsScore: BigInt(8),
      category: "Punctuality",
      comment: "Showed up right on time.",
      contactOk: true,
    },
    {
      id: BigInt(1),
      date: "2026-05-10",
      starRating: BigInt(5),
      npsScore: BigInt(9),
      category: "Quality of Work",
      comment: "Excellent repair, very clean!",
      contactOk: false,
    },
  ],
  submitFeedback: async () => BigInt(3),
};
