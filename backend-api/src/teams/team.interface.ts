export interface TransferTarget {
  playerName: string;
  position: string;
  reason: string;
}

export interface Team {
  id: string;
  name: string;
  logoUrl: string;
  idol: string;
  titles: string[];
  rebuildSummary: string;
  transferTargets: TransferTarget[];
}
