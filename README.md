# Apple Music Twitch Bot

A Twitch bot that allows your chat to request songs, vote to skip, and control playback using **Apple Music** via **Cider**.

This bot is similar to SpotchBot but works with Apple Music instead of Spotify. Only the streamer needs an Apple Music subscription!

## Features

- 🎵 **Song Requests**: Chat can request songs by name
- ⏭️ **Vote to Skip**: Democratic song skipping system (mods can skip instantly)
- 🔊 **Volume Control**: Moderators can adjust playback volume
- 📋 **Queue Management**: View upcoming songs
- 🎧 **Now Playing**: Display current song information
- 🔐 **Permission System**: Mod-only commands for volume and instant skip

## Prerequisites

1. **Linux server** (or Windows/macOS - works on all platforms)
2. **Apple Music subscription** (only the streamer needs this)
3. **Cider 2** installed ([Purchase for $3.49](https://cidercollective.itch.io/cider))
4. **Node.js 18+** installed
5. **Twitch account** for the bot
6. **Apple Developer account** (free) for API access

## Installation

### 1. Install Cider 2

Download and install Cider from [itch.io](https://cidercollective.itch.io/cider) ($3.49 one-time purchase).

Launch Cider and:
- Log in with your Apple Music account
- Go to **Settings** → **Connectivity** → **Enable Remote Control**
- Note the API port (default: `10767`)

### 2. Get Apple Music API Credentials

You need to create an Apple Music API developer token:

1. Sign up for [Apple Developer Program](https://developer.apple.com/) (free)
2. Create a **MusicKit identifier** at [developer.apple.com/account](https://developer.apple.com/account)
3. Generate a **Developer Token** following [Apple's documentation](https://developer.apple.com/documentation/applemusicapi/generating_developer_tokens)
4. (Optional) Generate a **User Token** for personalized features

### 3. Get Twitch OAuth Token

1. Go to [twitchapps.com/tmi](https://twitchapps.com/tmi/)
2. Log in with your bot's Twitch account
3. Copy the OAuth token (starts with `oauth:`)

### 4. Install the Bot

```bash
# Clone or download this repository
cd Audio-Bot

# Install dependencies
npm install

# Copy the example environment file
cp .env.example .env

# Edit .env with your credentials
nano .env
```

### 5. Configure Environment Variables

Edit `.env` and fill in your credentials:

```env
# Twitch Bot Configuration
TWITCH_USERNAME=your_bot_username
TWITCH_OAUTH_TOKEN=oauth:your_oauth_token_here
TWITCH_CHANNEL=your_channel_name

# Cider API Configuration
CIDER_API_URL=http://localhost:10767
CIDER_API_PASSWORD=

# Apple Music API Configuration
APPLE_MUSIC_DEVELOPER_TOKEN=your_developer_token_here
APPLE_MUSIC_USER_TOKEN=your_user_token_here

# Bot Settings
SKIP_VOTES_REQUIRED=3
COMMAND_PREFIX=!
```

## Usage

### Start the Bot

```bash
npm start
```

You should see:
```
✅ Connected to Twitch at irc-ws.chat.twitch.tv:443
🎵 Monitoring channel: your_channel
🎵 Cider API: http://localhost:10767
📋 Commands: !sr, !skip, !volume, !np, !queue
```

### Commands

| Command | Description | Permission |
|---------|-------------|------------|
| `!sr <song>` | Request a song | Everyone |
| `!skip` | Vote to skip current song (mods skip instantly) | Everyone |
| `!np` / `!nowplaying` | Show currently playing song | Everyone |
| `!queue` / `!q` | Show upcoming songs | Everyone |
| `!volume [0-100]` | Get or set volume | Mods only |
| `!play` | Resume playback | Everyone |
| `!pause` | Pause playback | Everyone |
| `!help` | Show available commands | Everyone |

### Examples

```
Viewer: !sr Never Gonna Give You Up
Bot: ✅ Added to queue: Rick Astley - Never Gonna Give You Up (requested by @Viewer)

Viewer1: !skip
Bot: Skip vote registered! (1/3)

Viewer2: !skip
Bot: Skip vote registered! (2/3)

Viewer3: !skip
Bot: ⏭️ Song skipped! (3 votes)

Mod: !volume 75
Bot: 🔊 Volume set to 75% by @Mod

Anyone: !np
Bot: 🎵 Now Playing: Rick Astley - Never Gonna Give You Up [3:32] (Whenever You Need Somebody)
```

## Architecture

```
Twitch Chat → Bot (Node.js)
                ↓
         Cider REST API
                ↓
         Apple Music (via MusicKit)
```

The bot listens to Twitch chat, searches for songs using the Apple Music API, and controls playback via Cider's local REST API.

## Troubleshooting

### "Failed to add song to queue. Make sure Cider is running!"

- Ensure Cider is running and logged into Apple Music
- Check that the API is enabled in Cider settings
- Verify `CIDER_API_URL` in `.env` matches Cider's port

### "No songs found"

- Check your Apple Music Developer Token is valid
- Ensure the song exists in the Apple Music catalog
- Try a more specific search query

### Bot doesn't connect to Twitch

- Verify your `TWITCH_OAUTH_TOKEN` is correct and starts with `oauth:`
- Check that `TWITCH_USERNAME` matches the bot's Twitch account
- Ensure `TWITCH_CHANNEL` is correct (lowercase)

### Songs don't play

- Make sure you have an active Apple Music subscription
- Verify you're logged into Apple Music in Cider
- Check Cider's playback controls work manually

## Development

```bash
# Install dependencies
npm install

# Run in development mode (with auto-reload)
npm run dev
```

### Project Structure

```
Audio-Bot/
├── src/
│   ├── api/
│   │   ├── CiderClient.js       # Cider REST API client
│   │   └── AppleMusicClient.js  # Apple Music API client
│   ├── commands/
│   │   ├── songRequest.js       # !sr command
│   │   ├── skip.js              # !skip command
│   │   ├── volume.js            # !volume command
│   │   ├── nowPlaying.js        # !np command
│   │   └── queue.js             # !queue command
│   ├── utils/
│   │   ├── VoteManager.js       # Skip voting system
│   │   └── permissions.js       # Permission helpers
│   └── index.js                 # Main bot entry point
├── .env.example                 # Environment template
├── package.json
└── README.md
```

## Credits

- Built with [tmi.js](https://github.com/tmijs/tmi.js) for Twitch integration
- Uses [Cider](https://cider.sh/) for Apple Music playback
- Apple Music API via [MusicKit](https://developer.apple.com/musickit/)

## License

MIT

## Support

For issues or questions, please open an issue on GitHub.