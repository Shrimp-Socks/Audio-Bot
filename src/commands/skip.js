import { isMod } from '../utils/permissions.js';

/**
 * Handle !skip command
 */
export async function handleSkip(channel, userstate, voteManager, client, cider) {
  // Mods can skip instantly
  if (isMod(userstate)) {
    try {
      await cider.next();
      voteManager.reset();
      return client.say(channel, `⏭️ Song skipped by @${userstate.username}`);
    } catch (error) {
      console.error('Error skipping song:', error);
      return client.say(channel, `Failed to skip song. Make sure Cider is running!`);
    }
  }

  // Regular users need to vote
  const result = voteManager.addVote(userstate.username);

  if (!result.voted) {
    return client.say(channel, `@${userstate.username} You've already voted to skip!`);
  }

  if (result.shouldSkip) {
    try {
      await cider.next();
      voteManager.reset();
      return client.say(channel, `⏭️ Song skipped! (${result.voteCount} votes)`);
    } catch (error) {
      console.error('Error skipping song:', error);
      voteManager.reset();
      return client.say(channel, `Failed to skip song. Make sure Cider is running!`);
    }
  } else {
    client.say(
      channel,
      `Skip vote registered! (${result.voteCount}/${result.voteCount + result.votesNeeded})`
    );
  }
}
