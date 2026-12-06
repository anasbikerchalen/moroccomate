let explorePromise: Promise<unknown> | null = null;
let resultPromise: Promise<unknown> | null = null;

/** Speculatively preload the Finder shell + CategoryQuiz chunk before navigation. */
export function prefetchExplorePage(): void {
  if (!explorePromise) {
    explorePromise = import('../components/finder/ExplorePage').catch(() => {
      explorePromise = null;
    });
  }
}

/** Speculatively preload ResultPage while the traveler answers quiz questions. */
export function prefetchResultPage(): void {
  if (!resultPromise) {
    resultPromise = import('../components/finder/ResultPage').catch(() => {
      resultPromise = null;
    });
  }
}
