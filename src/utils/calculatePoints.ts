/** Points awarded per attendance session. */
const POINTS_PER_ATTENDANCE = 10;

/**
 * Calculate total points from an array of point values.
 * @param pointValues - Array of individual point amounts.
 * @returns Sum of all points.
 */
export function calculateTotalPoints(pointValues: number[]): number {
  return pointValues.reduce((sum, pts) => sum + pts, 0);
}

/**
 * Get the number of points to award for a standard attendance check-in.
 * Can be extended to factor in streaks, bonuses, etc.
 */
export function getAttendancePoints(): number {
  return POINTS_PER_ATTENDANCE;
}
