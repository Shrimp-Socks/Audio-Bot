/**
 * Apple Music API Client
 * Documentation: https://developer.apple.com/documentation/applemusicapi/
 */
export class AppleMusicClient {
  constructor(developerToken, userToken = '') {
    this.developerToken = developerToken;
    this.userToken = userToken;
    this.baseURL = 'https://api.music.apple.com/v1';
  }

  /**
   * Makes a request to the Apple Music API
   */
  async request(endpoint, method = 'GET') {
    const url = `${this.baseURL}${endpoint}`;
    const headers = {
      'Authorization': `Bearer ${this.developerToken}`,
    };

    if (this.userToken) {
      headers['Music-User-Token'] = this.userToken;
    }

    try {
      const response = await fetch(url, { method, headers });

      if (!response.ok) {
        throw new Error(`Apple Music API error: ${response.status} ${response.statusText}`);
      }

      return await response.json();
    } catch (error) {
      console.error(`Failed to ${method} ${endpoint}:`, error.message);
      throw error;
    }
  }

  /**
   * Search the Apple Music catalog
   * @param {string} query - Search query
   * @param {string} types - Comma-separated types (songs, albums, artists, playlists)
   * @param {number} limit - Number of results per type (default: 5)
   */
  async search(query, types = 'songs', limit = 5) {
    const params = new URLSearchParams({
      term: query,
      types,
      limit: limit.toString(),
    });

    const data = await this.request(`/catalog/us/search?${params}`);
    return data.results;
  }

  /**
   * Search for songs only
   */
  async searchSongs(query, limit = 5) {
    const results = await this.search(query, 'songs', limit);
    return results.songs?.data || [];
  }

  /**
   * Get song by ID
   */
  async getSong(songId) {
    const data = await this.request(`/catalog/us/songs/${songId}`);
    return data.data[0];
  }

  /**
   * Format song for display
   */
  formatSong(song) {
    const attributes = song.attributes;
    return {
      id: song.id,
      name: attributes.name,
      artist: attributes.artistName,
      album: attributes.albumName,
      duration: Math.floor(attributes.durationInMillis / 1000),
      url: attributes.url,
    };
  }
}
