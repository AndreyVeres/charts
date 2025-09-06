export type Holder = {
  holder: string;
  share_percent: string;
};

export const normalizeData = (data: Holder[]) => {
  const aggregatedMap = new Map<string, number>();

  data.forEach(({ holder, share_percent }) => {
    const currentPercent = parseFloat(share_percent);
    const existingPercent = aggregatedMap.get(holder) || 0;
    aggregatedMap.set(holder, existingPercent + currentPercent);
  });

  const totalPercent = Array.from(aggregatedMap.values()).reduce((sum, percent) => sum + percent, 0);

  return Array.from(aggregatedMap.entries()).map(([holder, percent]) => ({
    holder,
    share_percent: ((percent / totalPercent) * 100).toFixed(2),
  }));
};
