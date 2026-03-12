/** Payload for recording attendance via QR code scan. */
export interface RecordAttendanceInput {
  userId: string;
  sessionId: string;
}

/** Response after successfully recording attendance. */
export interface AttendanceResult {
  attendanceId: string;
  pointsAwarded: number;
  newBadges: string[];
}
