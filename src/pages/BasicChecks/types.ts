interface checkType {
  alertCount: number;
  breachCount: number;
  lastRunDate: string;
  successCount: number;
}

interface checkDataType {
  businessSegmentLimit: checkType;
  clientLimit: checkType;
  countryLimit: checkType;
  economicGroupLimit: checkType;
  productLimit: checkType;
  sectorLimit: checkType;
  subSectorLimit: checkType;
  totalAlert: number;
  totalBreach: number;
  totalChecks: number;
  totalPassed: number;
}

export type { checkType, checkDataType };
