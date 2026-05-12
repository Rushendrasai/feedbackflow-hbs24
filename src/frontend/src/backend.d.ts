import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface FeedbackEntry {
    id: bigint;
    starRating: bigint;
    date: string;
    comment: string;
    category: string;
    contactOk: boolean;
    npsScore: bigint;
}
export interface backendInterface {
    /**
     * / Return all feedback entries, most recent first.
     */
    getAllFeedback(): Promise<Array<FeedbackEntry>>;
    /**
     * / Submit new feedback. Returns the auto-assigned id.
     */
    submitFeedback(starRating: bigint, npsScore: bigint, category: string, comment: string, contactOk: boolean, date: string): Promise<bigint>;
}
