import { isMod } from '../utils/permissions.js';

/**
 * Handle !volume command (mod only)
 */
export async function handleVolume(channel, userstate, args, client, cider) {
  if (!isMod(userstate)) {
    return client.say(channel, `@${userstate.username} Only moderators can change the volume!`);
  }

  if (args.length === 0) {
    try {
      const volume = await cider.getVolume();
      const percent = Math.round(volume * 100);
      return client.say(channel, `🔊 Current volume: ${percent}%`);
    } catch (error) {
      console.error('Error getting volume:', error);
      return client.say(channel, `Failed to get volume. Make sure Cider is running!`);
    }
  }

  const volumePercent = parseInt(args[0]);

  if (isNaN(volumePercent) || volumePercent < 0 || volumePercent > 100) {
    return client.say(channel, `@${userstate.username} Volume must be a number between 0 and 100`);
  }

  try {
    await cider.setVolumePercent(volumePercent);
    client.say(channel, `🔊 Volume set to ${volumePercent}% by @${userstate.username}`);
  } catch (error) {
    console.error('Error setting volume:', error);
    client.say(channel, `Failed to set volume. Make sure Cider is running!`);
  }
}
