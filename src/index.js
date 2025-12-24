import tmi from 'tmi.js';
import dotenv from 'dotenv';
import { CiderClient } from './api/CiderClient.js';
import { AppleMusicClient } from './api/AppleMusicClient.js';
import { VoteManager } from './utils/VoteManager.js';
import { handleSongRequest } from './commands/songRequest.js';
import { handleSkip } from './commands/skip.js';
import { handleVolume } from './commands/volume.js';
import { handleNowPlaying } from './commands/nowPlaying.js';
import { handleQueue } from './commands/queue.js';

// Load environment variables
dotenv.config();

// Initialize API clients
const cider = new CiderClient(
  process.env.CIDER_API_URL || 'http://localhost:10767',
  process.env.CIDER_API_PASSWORD || ''
);

const appleMusic = new AppleMusicClient(
  process.env.APPLE_MUSIC_DEVELOPER_TOKEN || '',
  process.env.APPLE_MUSIC_USER_TOKEN || ''
);

// Initialize vote manager
const voteManager = new VoteManager(
  parseInt(process.env.SKIP_VOTES_REQUIRED) || 3
);

// Configure Twitch bot
const client = new tmi.Client({
  options: { debug: false },
  identity: {
    username: process.env.TWITCH_USERNAME,
    password: process.env.TWITCH_OAUTH_TOKEN,
  },
  channels: [process.env.TWITCH_CHANNEL],
});

// Command prefix
const PREFIX = process.env.COMMAND_PREFIX || '!';

// Connect to Twitch
client.connect().catch(console.error);

// Event: Bot connected
client.on('connected', (addr, port) => {
  console.log(`✅ Connected to Twitch at ${addr}:${port}`);
  console.log(`🎵 Monitoring channel: ${process.env.TWITCH_CHANNEL}`);
  console.log(`🎵 Cider API: ${process.env.CIDER_API_URL || 'http://localhost:10767'}`);
  console.log(`📋 Commands: ${PREFIX}sr, ${PREFIX}skip, ${PREFIX}volume, ${PREFIX}np, ${PREFIX}queue`);
});

// Event: Message received
client.on('message', async (channel, userstate, message, self) => {
  // Ignore bot's own messages
  if (self) return;

  // Check if message starts with command prefix
  if (!message.startsWith(PREFIX)) return;

  // Parse command and arguments
  const args = message.slice(PREFIX.length).trim().split(/\s+/);
  const command = args.shift().toLowerCase();

  // Handle commands
  try {
    switch (command) {
      case 'sr':
      case 'songrequest':
        await handleSongRequest(channel, userstate, args, client, cider, appleMusic);
        break;

      case 'skip':
      case 'voteskip':
        await handleSkip(channel, userstate, voteManager, client, cider);
        break;

      case 'volume':
      case 'vol':
        await handleVolume(channel, userstate, args, client, cider);
        break;

      case 'nowplaying':
      case 'np':
      case 'song':
      case 'currentsong':
        await handleNowPlaying(channel, client, cider);
        break;

      case 'queue':
      case 'q':
        await handleQueue(channel, client, cider);
        break;

      case 'play':
        await cider.play();
        client.say(channel, '▶️ Playback resumed');
        break;

      case 'pause':
        await cider.pause();
        client.say(channel, '⏸️ Playback paused');
        break;

      case 'help':
      case 'commands':
        client.say(
          channel,
          `🎵 Commands: ${PREFIX}sr <song>, ${PREFIX}skip, ${PREFIX}np, ${PREFIX}queue, ${PREFIX}volume [0-100] (mod)`
        );
        break;
    }
  } catch (error) {
    console.error(`Error handling command "${command}":`, error);
  }
});

// Reset skip votes when song changes
let lastSongId = null;
setInterval(async () => {
  try {
    const nowPlaying = await cider.getNowPlaying();
    if (nowPlaying && nowPlaying.id !== lastSongId) {
      lastSongId = nowPlaying.id;
      voteManager.reset();
    }
  } catch (error) {
    // Silently fail - Cider might not be running
  }
}, 5000); // Check every 5 seconds

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n👋 Shutting down bot...');
  client.disconnect();
  process.exit(0);
});
