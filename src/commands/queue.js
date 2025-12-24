/**
 * Handle !queue command
 */
export async function handleQueue(channel, client, cider) {
  try {
    const queue = await cider.getQueue();

    if (!queue || queue.length === 0) {
      return client.say(channel, `📋 The queue is empty`);
    }

    // Show next 3 songs in queue
    const upcoming = queue.slice(0, 3).map((song, index) => {
      const attrs = song.attributes;
      return `${index + 1}. ${attrs.artistName} - ${attrs.name}`;
    });

    const queueText = upcoming.join(' | ');
    const remaining = queue.length > 3 ? ` (+${queue.length - 3} more)` : '';

    client.say(channel, `📋 Upcoming: ${queueText}${remaining}`);
  } catch (error) {
    console.error('Error getting queue:', error);
    client.say(channel, `Failed to get queue. Make sure Cider is running!`);
  }
}
