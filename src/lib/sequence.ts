/** "HH:MM:SS:FF" → seconds, at 25 fps. */
export function timecodeToSeconds(tc: string, fps = 25): number {
  const [hh, mm, ss, ff] = tc.split(":").map(Number);
  return hh * 3600 + mm * 60 + ss + ff / fps;
}

/** Where the page sequence ends: the contact clip runs from 00:05:00:00 to here. */
export const sequenceSeconds = 330;
