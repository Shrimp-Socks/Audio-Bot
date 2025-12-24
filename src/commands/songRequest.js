import { isMod } from '../utils/permissions.js';

/**
 * Handle !sr (song request) command
 */
export async function handleSongRequest(channel, userstate, args, client, cider, appleMusic) {
  if (args.length === 0) {
    return client.say(channel, `@${userstate.username} Usage: !sr <song name> or !sr <artist - song>`);
  }

  const query = args.join(' ');

  try {
    // Search for the song on Apple Music
    const songs = await appleMusic.searchSongs(query, 3);

    if (songs.length === 0) {
      return client.say(channel, `@${userstate.username} No songs found for "${query}"`);
    }

    const song = songs[0];
    const formatted = appleMusic.formatSong(song);

    // Add to Cider queue using the song ID
    await cider.addToQueue({
      id: song.id,
      type: 'songs'
    });

    client.say(
      channel,
      `✅ Added to queue: ${formatted.artist} - ${formatted.name} (requested by @${userstate.username})`
    );
  } catch (error) {
    console.error('Error adding song to queue:', error);
    client.say(channel, `@${userstate.username} Failed to add song to queue. Make sure Cider is running!`);
  }
}
