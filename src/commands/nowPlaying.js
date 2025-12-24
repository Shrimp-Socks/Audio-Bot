import { formatDuration } from '../utils/permissions.js';

/**
 * Handle !nowplaying / !np / !song command
 */
export async function handleNowPlaying(channel, client, cider) {
  try {
    const nowPlaying = await cider.getNowPlaying();

    if (!nowPlaying || !nowPlaying.attributes) {
      return client.say(channel, `🎵 No song currently playing`);
    }

    const attrs = nowPlaying.attributes;
    const duration = formatDuration(Math.floor(attrs.durationInMillis / 1000));

    client.say(
      channel,
      `🎵 Now Playing: ${attrs.artistName} - ${attrs.name} [${duration}] (${attrs.albumName})`
    );
  } catch (error) {
    console.error('Error getting now playing:', error);
    client.say(channel, `Failed to get current song. Make sure Cider is running!`);
  }
}
