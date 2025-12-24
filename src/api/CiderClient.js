/**
 * Cider REST API Client
 * Documentation: https://cider.sh/docs/client/rpc
 */
export class CiderClient {
  constructor(baseURL = 'http://localhost:10767', password = '') {
    this.baseURL = baseURL;
    this.password = password;
  }

  /**
   * Makes a request to the Cider API
   */
  async request(endpoint, method = 'GET', body = null) {
    const url = `${this.baseURL}/api/v1/playback${endpoint}`;
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (this.password) {
      options.headers['Authorization'] = `Bearer ${this.password}`;
    }

    if (body) {
      options.body = JSON.stringify(body);
    }

    try {
      const response = await fetch(url, options);

      if (!response.ok) {
        throw new Error(`Cider API error: ${response.status} ${response.statusText}`);
      }

      // Some endpoints return no content
      const text = await response.text();
      return text ? JSON.parse(text) : null;
    } catch (error) {
      console.error(`Failed to ${method} ${endpoint}:`, error.message);
      throw error;
    }
  }

  // ============ Playback Control ============

  async play() {
    return this.request('/play', 'POST');
  }

  async pause() {
    return this.request('/pause', 'POST');
  }

  async playPause() {
    return this.request('/playpause', 'POST');
  }

  async next() {
    return this.request('/next', 'POST');
  }

  async previous() {
    return this.request('/previous', 'POST');
  }

  async seek(seconds) {
    return this.request('/seek', 'POST', { position: seconds });
  }

  // ============ Volume Control ============

  async getVolume() {
    return this.request('/volume', 'GET');
  }

  /**
   * Set volume (0.0 to 1.0)
   */
  async setVolume(volume) {
    if (volume < 0 || volume > 1) {
      throw new Error('Volume must be between 0 and 1');
    }
    return this.request('/volume', 'POST', { volume });
  }

  /**
   * Set volume from percentage (0-100)
   */
  async setVolumePercent(percent) {
    const volume = Math.max(0, Math.min(100, percent)) / 100;
    return this.setVolume(volume);
  }

  // ============ Queue Management ============

  async getQueue() {
    return this.request('/queue', 'GET');
  }

  async clearQueue() {
    return this.request('/queue/clear', 'POST');
  }

  /**
   * Add item to end of queue
   */
  async addToQueue(item) {
    return this.request('/queue/add', 'POST', { item });
  }

  /**
   * Add item to play next
   */
  async addNext(item) {
    return this.request('/queue/add-next', 'POST', { item });
  }

  /**
   * Jump to specific index in queue
   */
  async changeToIndex(index) {
    return this.request('/queue/change-to-index', 'POST', { index });
  }

  /**
   * Remove item by index
   */
  async removeByIndex(index) {
    return this.request('/queue/remove-by-index', 'POST', { index });
  }

  /**
   * Move item to new position
   */
  async moveToPosition(fromIndex, toIndex) {
    return this.request('/queue/move-to-position', 'POST', {
      from: fromIndex,
      to: toIndex
    });
  }

  // ============ Status ============

  async isActive() {
    return this.request('/active', 'GET');
  }

  async getNowPlaying() {
    return this.request('/now-playing', 'GET');
  }

  async getRepeatMode() {
    return this.request('/repeat', 'GET');
  }
}
