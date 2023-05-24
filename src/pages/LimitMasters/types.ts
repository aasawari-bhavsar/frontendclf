interface responseType {
  id?: number;
  limitTypeId: number;
  limitName: string;
  limitTypeParameter: number;
  limitValue: number;
  businessSegment: number;
  segmentName: string;
  effectiveFromDate: string;
  effectiveTillDate?: string;
  businessSegmentSpecificRule?: string;
  userId: number;
  isActive: boolean;
  isBaseLimit: boolean;
  isTempLimit: boolean;
}

interface limitNamesData {
  ClLimitId: number;
  ClLimitName: string;
}

interface businessSegments {
  clBusSegId: number;
  clBusSegName: string;
  clBusSegCode: string;
  clBusSegDesc: string;
  cl_Client: any[];
  cl_SegmentDateWiseEC: any[];
  cl_SegmentLimit: any[];
}

export type { responseType, limitNamesData, businessSegments };
