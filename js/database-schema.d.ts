export interface UserProfile {
    username: string;
    email: string;
    score: number;
    level: number;
    progress: number;
    badges: Record<string, true>;
    challengesCompleted: Record<string, true>;
    createdAt: string;
}
export interface QuizResponse {
    questionId: string;
    answer: string;
    correct: boolean;
    timestamp: string;
}
export type CoreChallengeId = 'quiz' | 'phishing' | 'password' | 'scenarios-all';
export type ChallengeId = CoreChallengeId | `scenario-${number}`;
export interface ChallengeProgress {
    completed: boolean;
    attempts: number;
    completedAt: string | null;
}
export type UserChallengeProgress = Partial<Record<ChallengeId, ChallengeProgress>>;
export interface LeaderboardEntry extends UserProfile {
    uid: string;
}
//# sourceMappingURL=database-schema.d.ts.map