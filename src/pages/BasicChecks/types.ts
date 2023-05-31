type CheckType = {
  alertCount: number;
  breachCount: number;
  lastRunDate: string;
  successCount: number;
};

type CheckDataType = {
  businessSegmentLimit: CheckType;
  clientLimit: CheckType;
  countryLimit: CheckType;
  economicGroupLimit: CheckType;
  productLimit: CheckType;
  sectorLimit: CheckType;
  subSectorLimit: CheckType;
  totalAlert: number;
  totalBreach: number;
  totalChecks: number;
  totalPassed: number;
};

export type { CheckType, CheckDataType };
