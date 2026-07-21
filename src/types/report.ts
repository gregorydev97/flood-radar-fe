export type ReportSeverity =
  | 'LOW'
  | 'MEDIUM'
  | 'HIGH';

export type Report = {
  id: string;
  latitude: number;
  longitude: number;
  severity: ReportSeverity;
  comment: string | null;
};