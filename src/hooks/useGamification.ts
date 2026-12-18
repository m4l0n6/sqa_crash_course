import { useCallback, useEffect, useMemo, useState } from "react"

const GAMIFICATION_KEY = "sqa_crash_course_gamification_v1"

export interface GamificationState {
  xp: number
  bestStreak: number
  currentStreak: number
  blitzHighScore: number
  blitzPlayed: number
  masteredFlashcards: string[]
  solvedChallenges: string[]
  solvedSchoolQs: string[]
  mockExamBestPercent: number
  dailyChecklist: Record<string, boolean>
}

export interface QaRank {
  level: number
  title: string
  minXp: number
  nextXp: number
}

export const QA_RANKS: QaRank[] = [
  { level: 1, title: "Tân binh QA", minXp: 0, nextXp: 150 },
  { level: 2, title: "Kỹ sư Kiểm thử", minXp: 150, nextXp: 400 },
  { level: 3, title: "Chuyên gia Hộp đen", minXp: 400, nextXp: 750 },
  { level: 4, title: "Bậc thầy Cyclomatic", minXp: 750, nextXp: 1200 },
  { level: 5, title: "SQA Master", minXp: 1200, nextXp: 2000 },
]

export interface AchievementBadge {
  id: string
  title: string
  description: string
  unlocked: boolean
}

const DEFAULT_GAMIFICATION: GamificationState = {
  xp: 0,
  bestStreak: 0,
  currentStreak: 0,
  blitzHighScore: 0,
  blitzPlayed: 0,
  masteredFlashcards: [],
  solvedChallenges: [],
  solvedSchoolQs: [],
  mockExamBestPercent: 0,
  dailyChecklist: {},
}

function loadGamification(): GamificationState {
  try {
    const raw = window.localStorage.getItem(GAMIFICATION_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<GamificationState>
      return {
        ...DEFAULT_GAMIFICATION,
        ...parsed,
        masteredFlashcards: parsed.masteredFlashcards ?? [],
        solvedChallenges: parsed.solvedChallenges ?? [],
        solvedSchoolQs: parsed.solvedSchoolQs ?? [],
        dailyChecklist: parsed.dailyChecklist ?? {},
      }
    }
  } catch {
    // ignore
  }
  return DEFAULT_GAMIFICATION
}

export function getRankForXp(xp: number): QaRank {
  for (let i = QA_RANKS.length - 1; i >= 0; i--) {
    if (xp >= QA_RANKS[i].minXp) return QA_RANKS[i]
  }
  return QA_RANKS[0]
}

export function useGamification() {
  const [gState, setGState] = useState<GamificationState>(loadGamification)

  useEffect(() => {
    try {
      window.localStorage.setItem(GAMIFICATION_KEY, JSON.stringify(gState))
    } catch {
      // ignore
    }
  }, [gState])

  const awardXp = useCallback((amount: number, incrementStreak = false) => {
    setGState((prev) => {
      const nextStreak = incrementStreak ? prev.currentStreak + 1 : prev.currentStreak
      return {
        ...prev,
        xp: prev.xp + Math.max(0, Math.round(amount)),
        currentStreak: nextStreak,
        bestStreak: Math.max(prev.bestStreak, nextStreak),
      }
    })
  }, [])

  const resetStreak = useCallback(() => {
    setGState((prev) => ({ ...prev, currentStreak: 0 }))
  }, [])

  const recordBlitzResult = useCallback((score: number, maxCombo: number, earnedXp: number) => {
    setGState((prev) => ({
      ...prev,
      xp: prev.xp + earnedXp,
      blitzPlayed: prev.blitzPlayed + 1,
      blitzHighScore: Math.max(prev.blitzHighScore, score),
      bestStreak: Math.max(prev.bestStreak, maxCombo),
    }))
  }, [])

  const markFlashcardMastered = useCallback((cardId: string) => {
    setGState((prev) => {
      if (prev.masteredFlashcards.includes(cardId)) return prev
      return {
        ...prev,
        xp: prev.xp + 15,
        masteredFlashcards: [...prev.masteredFlashcards, cardId],
      }
    })
  }, [])

  const unmarkFlashcardMastered = useCallback((cardId: string) => {
    setGState((prev) => ({
      ...prev,
      masteredFlashcards: prev.masteredFlashcards.filter((id) => id !== cardId),
    }))
  }, [])

  const markChallengeSolved = useCallback((challengeId: string, xpReward = 40) => {
    setGState((prev) => {
      const already = prev.solvedChallenges.includes(challengeId)
      return {
        ...prev,
        xp: already ? prev.xp : prev.xp + xpReward,
        solvedChallenges: already ? prev.solvedChallenges : [...prev.solvedChallenges, challengeId],
      }
    })
  }, [])

  const markSchoolQuestionSolved = useCallback((qId: string, xpReward = 25) => {
    setGState((prev) => {
      const already = prev.solvedSchoolQs.includes(qId)
      return {
        ...prev,
        xp: already ? prev.xp : prev.xp + xpReward,
        solvedSchoolQs: already ? prev.solvedSchoolQs : [...prev.solvedSchoolQs, qId],
      }
    })
  }, [])

  const recordMockExamScore = useCallback((percent: number) => {
    setGState((prev) => ({
      ...prev,
      xp: prev.xp + Math.round(percent * 1.2),
      mockExamBestPercent: Math.max(prev.mockExamBestPercent, percent),
    }))
  }, [])

  const toggleDailyTask = useCallback((taskId: string) => {
    setGState((prev) => ({
      ...prev,
      dailyChecklist: {
        ...prev.dailyChecklist,
        [taskId]: !prev.dailyChecklist[taskId],
      },
    }))
  }, [])

  const resetGamification = useCallback(() => {
    setGState(DEFAULT_GAMIFICATION)
  }, [])

  const rank = useMemo(() => getRankForXp(gState.xp), [gState.xp])
  const rankProgressPercent = useMemo(() => {
    const span = Math.max(1, rank.nextXp - rank.minXp)
    return Math.min(100, Math.round(((gState.xp - rank.minXp) / span) * 100))
  }, [gState.xp, rank])

  const badges = useMemo<AchievementBadge[]>(
    () => [
      {
        id: "blitz-streak",
        title: "Phản xạ Chớp nhoáng",
        description: "Đạt chuỗi Combo ≥ 5 câu đúng liên tiếp trong Speed Blitz",
        unlocked: gState.bestStreak >= 5,
      },
      {
        id: "flashcard-10",
        title: "Trí nhớ Siêu tốc",
        description: "Thuộc ít nhất 10 thẻ công thức & cặp khái niệm Flashcard",
        unlocked: gState.masteredFlashcards.length >= 10,
      },
      {
        id: "practice-master",
        title: "Thực chiến 4,5 điểm",
        description: "Giải đúng ít nhất 5 bài tập Vận dụng Hộp đen / Hộp trắng / Đổi yêu cầu",
        unlocked: gState.solvedChallenges.length >= 5,
      },
      {
        id: "sschool-ready",
        title: "Sẵn sàng Phiếu S-School 0,8đ",
        description: "Hoàn thành ít nhất 5/6 câu ôn tập phòng thi cho Project S-School",
        unlocked: gState.solvedSchoolQs.length >= 5,
      },
      {
        id: "mock-75",
        title: "Vượt ải Đề thi 75 phút",
        description: "Đạt ≥ 70% trong bài thi thử tổng hợp 8,0 điểm",
        unlocked: gState.mockExamBestPercent >= 70,
      },
      {
        id: "qa-veteran",
        title: "SQA Master",
        description: "Tích lũy tối thiểu 750 XP ôn luyện trong hôm nay",
        unlocked: gState.xp >= 750,
      },
    ],
    [gState]
  )

  return {
    gState,
    rank,
    rankProgressPercent,
    badges,
    awardXp,
    resetStreak,
    recordBlitzResult,
    markFlashcardMastered,
    unmarkFlashcardMastered,
    markChallengeSolved,
    markSchoolQuestionSolved,
    recordMockExamScore,
    toggleDailyTask,
    resetGamification,
  }
}
