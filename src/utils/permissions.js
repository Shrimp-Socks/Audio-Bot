/**
 * Check if user has moderator permissions
 */
export function isMod(userstate) {
  return (
    userstate.mod ||
    userstate.badges?.broadcaster === '1' ||
    userstate.badges?.moderator === '1'
  );
}

/**
 * Check if user is the broadcaster
 */
export function isBroadcaster(userstate) {
  return userstate.badges?.broadcaster === '1';
}

/**
 * Check if user is VIP
 */
export function isVIP(userstate) {
  return userstate.badges?.vip === '1';
}

/**
 * Format duration in seconds to MM:SS
 */
export function formatDuration(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
