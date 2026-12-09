import { formatDate } from "@/lib/utils";

import { Card, CardTitle } from "@/components/ui/card";

export type OverallLeaderboardRow = {
  rank: number;
  studentId?: string;
  studentName: string;
  email?: string;
  phoneNumber?: string;
  totalScore: number;
  levelsSolved: number;
  levelsAttempted: number;
  totalClues: number;
  totalQuestions: number;
  lastActive: string | Date | null;
};

export function OverallLeaderboardTable({
  rows,
  showContactDetails = false,
}: {
  rows: OverallLeaderboardRow[];
  showContactDetails?: boolean;
}) {
  return (
    <Card>
      <CardTitle>Overall Leaderboard</CardTitle>
      <div className="mt-4 overflow-x-auto">
        {rows.length === 0 ? (
          <p className="text-sm text-muted">No player scores recorded yet.</p>
        ) : (
          <table className="min-w-full text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="pb-3 pr-4">Rank</th>
                <th className="pb-3 pr-4">Player</th>
                <th className="pb-3 pr-4">Email</th>
                {showContactDetails && <th className="pb-3 pr-4">Phone</th>}
                <th className="pb-3 pr-4">Levels Solved</th>
                <th className="pb-3 pr-4">Attempted</th>
                <th className="pb-3 pr-4">Total Score</th>
                <th className="pb-3 pr-4">Clues</th>
                <th className="pb-3 pr-4">Questions</th>
                <th className="pb-3">Last Active</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr className="border-t border-white/5" key={`${row.studentName}-${row.email ?? ""}-${row.rank}`}>
                  <td className="py-3 pr-4 font-semibold text-amber-300">#{row.rank}</td>
                  <td className="py-3 pr-4">{row.studentName}</td>
                  <td className="py-3 pr-4 text-muted">{row.email ?? "-"}</td>
                  {showContactDetails && (
                    <td className="py-3 pr-4 text-muted">{row.phoneNumber || "-"}</td>
                  )}
                  <td className="py-3 pr-4">{row.levelsSolved}</td>
                  <td className="py-3 pr-4">{row.levelsAttempted}</td>
                  <td className="py-3 pr-4 font-semibold">{row.totalScore}</td>
                  <td className="py-3 pr-4">{row.totalClues}</td>
                  <td className="py-3 pr-4">{row.totalQuestions}</td>
                  <td className="py-3">{formatDate(row.lastActive)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Card>
  );
}

export function ScoreboardTable({
  rows,
  showContactDetails = false,
}: {
  rows: Array<{
    rank: number;
    studentName: string;
    email?: string;
    phoneNumber?: string;
    rollNumber?: string;
    caseTitle: string;
    score: number;
    questionsAsked: number;
    criticalCluesFound: number;
    hintsUsed?: number;
    timelineAccuracy?: number;
    contradictionsFound?: number;
    avgPressure?: number;
    finalResult: string;
    solvedTime: string | Date | null;
  }>;
  showContactDetails?: boolean;
}) {
  return (
    <Card>
      <CardTitle>Level-by-Level Leaderboard</CardTitle>
      <div className="mt-4 overflow-x-auto">
        {rows.length === 0 ? (
          <p className="text-sm text-muted">No level attempts recorded yet.</p>
        ) : (
          <table className="min-w-full text-left text-sm">
            <thead className="text-muted">
              <tr>
                <th className="pb-3 pr-4">Rank</th>
                <th className="pb-3 pr-4">Player</th>
                <th className="pb-3 pr-4">Email</th>
                {showContactDetails && <th className="pb-3 pr-4">Phone</th>}
                <th className="pb-3 pr-4">Case / Level</th>
                <th className="pb-3 pr-4">Score</th>
                <th className="pb-3 pr-4">Questions</th>
                <th className="pb-3 pr-4">Clues</th>
                <th className="pb-3 pr-4">Hints</th>
                <th className="pb-3 pr-4">Timeline Acc</th>
                <th className="pb-3 pr-4">Contradictions</th>
                <th className="pb-3 pr-4">Avg Pressure</th>
                <th className="pb-3 pr-4">Result</th>
                <th className="pb-3">Solved Time</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr
                  className="border-t border-white/5"
                  key={`${row.studentName}-${row.email ?? ""}-${row.caseTitle}-${row.rank}`}
                >
                  <td className="py-3 pr-4 font-semibold text-amber-300">#{row.rank}</td>
                  <td className="py-3 pr-4">{row.studentName}</td>
                  <td className="py-3 pr-4 text-muted">{row.email || row.rollNumber || "-"}</td>
                  {showContactDetails && (
                    <td className="py-3 pr-4 text-muted">{row.phoneNumber || "-"}</td>
                  )}
                  <td className="py-3 pr-4">{row.caseTitle}</td>
                  <td className="py-3 pr-4 font-semibold">{row.score}</td>
                  <td className="py-3 pr-4">{row.questionsAsked}</td>
                  <td className="py-3 pr-4">{row.criticalCluesFound}</td>
                  <td className="py-3 pr-4">{row.hintsUsed ?? 0}</td>
                  <td className="py-3 pr-4">{row.timelineAccuracy ?? 0}%</td>
                  <td className="py-3 pr-4">{row.contradictionsFound ?? 0}</td>
                  <td className="py-3 pr-4">{row.avgPressure ?? 0}%</td>
                  <td className="py-3 pr-4 capitalize">{row.finalResult.replaceAll("_", " ")}</td>
                  <td className="py-3">{formatDate(row.solvedTime)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Card>
  );
}
