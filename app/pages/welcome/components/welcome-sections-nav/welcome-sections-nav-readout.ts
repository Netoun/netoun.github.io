export interface SectionsReadout {
  progress: number;
  activeIndex: number;
}

export function readSections(
  tops: readonly number[],
  scrollY: number,
  viewportHeight: number,
  scrollMax: number,
): SectionsReadout {
  const lastIndex = tops.length - 1;
  if (lastIndex <= 0) return { progress: 1, activeIndex: 0 };
  if (scrollMax <= 0 || scrollY >= scrollMax - 2) return { progress: 1, activeIndex: lastIndex };

  const anchorY = scrollY + viewportHeight / 2;
  let index = 0;
  while (index < lastIndex && anchorY >= tops[index + 1]) index++;
  if (index >= lastIndex) return { progress: 1, activeIndex: lastIndex };

  const span = Math.max(1, tops[index + 1] - tops[index]);
  const t = Math.min(1, Math.max(0, (anchorY - tops[index]) / span));
  return { progress: (index + t) / lastIndex, activeIndex: index };
}
