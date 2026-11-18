/** What one play of a level has gathered so far; the HUD draws it and the result screen scores it. */
export interface RunState {
  hearts: number;
  stars: number;
  totalStars: number;
  ingredients: boolean[];
  hits: number;
  startedAt: number;
}

export const MAX_HEARTS = 3;

export interface RunResult {
  readonly levelIndex: number;
  readonly stars: number;
  readonly totalStars: number;
  readonly ingredients: readonly boolean[];
  readonly seconds: number;
  readonly hits: number;
  readonly score: number;
  readonly hats: number;
}

/** Score and the 1–3 chef-hat rating. Hats: cooked = 1, every ingredient = 2, plus 80% of the stars = 3. */
export const scoreRun = (levelIndex: number, s: RunState, seconds: number, parSeconds: number): RunResult => {
  const got = s.ingredients.filter(Boolean).length;
  const all = got === s.ingredients.length;
  const score = Math.max(0, s.stars * 10 + got * 100 + Math.round(Math.max(0, parSeconds - seconds) * 5) - s.hits * 20);
  const hats = all && s.stars >= s.totalStars * 0.8 ? 3 : all ? 2 : 1;
  return { levelIndex, stars: s.stars, totalStars: s.totalStars, ingredients: [...s.ingredients], seconds, hits: s.hits, score, hats };
};

const KEY = 'kitchen-dash-best';

/** Best hats per level, kept in this browser only (progress proper goes through Game Kit). */
export const Best = {
  read: (): Record<string, number> => {
    try {
      return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Record<string, number>;
    } catch {
      return {};
    }
  },
  save: (levelId: string, hats: number): void => {
    try {
      const all = Best.read();
      all[levelId] = Math.max(all[levelId] ?? 0, hats);
      localStorage.setItem(KEY, JSON.stringify(all));
    } catch {
      /* storage blocked: progress is simply not remembered */
    }
  },
};
