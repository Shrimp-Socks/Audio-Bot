/**
 * Manages voting for skipping songs
 */
export class VoteManager {
  constructor(votesRequired = 3) {
    this.votesRequired = votesRequired;
    this.currentVotes = new Set();
  }

  /**
   * Add a vote from a user
   * @returns {Object} { voted, voteCount, votesNeeded, shouldSkip }
   */
  addVote(username) {
    const normalizedUsername = username.toLowerCase();

    if (this.currentVotes.has(normalizedUsername)) {
      return {
        voted: false,
        voteCount: this.currentVotes.size,
        votesNeeded: this.votesRequired - this.currentVotes.size,
        shouldSkip: false,
      };
    }

    this.currentVotes.add(normalizedUsername);
    const shouldSkip = this.currentVotes.size >= this.votesRequired;

    return {
      voted: true,
      voteCount: this.currentVotes.size,
      votesNeeded: this.votesRequired - this.currentVotes.size,
      shouldSkip,
    };
  }

  /**
   * Reset votes (called when song changes or skip happens)
   */
  reset() {
    this.currentVotes.clear();
  }

  /**
   * Get current vote count
   */
  getVoteCount() {
    return this.currentVotes.size;
  }

  /**
   * Check if user has already voted
   */
  hasVoted(username) {
    return this.currentVotes.has(username.toLowerCase());
  }
}
