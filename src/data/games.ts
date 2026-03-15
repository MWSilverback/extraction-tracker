// Defines the data structure for extraction shooter game stats and the core dataset used throughout the app.

export interface GameStatsPoint {
  game: string;
  launchDate: string; // ISO date string from the CSV launch_date column
  daysSinceLaunch: number;
  avgPlayers: number;
  peakPlayers: number;
}

// daysSinceLaunch normalizes time across different release dates so we can compare trajectories fairly:
// instead of plotting calendar dates (which are all over the place), we plot "how many days since this game launched".
// That means day 0, 30, 60, etc. line up across games, revealing relative momentum and drop-off patterns.
export const gameStats: GameStatsPoint[] = [
  // Escape from Tarkov — the OG, long slow decline over years
  {
    game: "Escape from Tarkov",
    launchDate: "2017-07-27",
    daysSinceLaunch: 0,
    avgPlayers: 45000,
    peakPlayers: 58000,
  },
  {
    game: "Escape from Tarkov",
    launchDate: "2017-07-27",
    daysSinceLaunch: 180,
    avgPlayers: 62000,
    peakPlayers: 80000,
  },
  {
    game: "Escape from Tarkov",
    launchDate: "2017-07-27",
    daysSinceLaunch: 365,
    avgPlayers: 75000,
    peakPlayers: 98000,
  },
  {
    game: "Escape from Tarkov",
    launchDate: "2017-07-27",
    daysSinceLaunch: 730,
    avgPlayers: 95000,
    peakPlayers: 130000,
  },
  {
    game: "Escape from Tarkov",
    launchDate: "2017-07-27",
    daysSinceLaunch: 1095,
    avgPlayers: 110000,
    peakPlayers: 180000,
  },
  {
    game: "Escape from Tarkov",
    launchDate: "2017-07-27",
    daysSinceLaunch: 1460,
    avgPlayers: 85000,
    peakPlayers: 120000,
  },
  {
    game: "Escape from Tarkov",
    launchDate: "2017-07-27",
    daysSinceLaunch: 1825,
    avgPlayers: 60000,
    peakPlayers: 90000,
  },
  {
    game: "Escape from Tarkov",
    launchDate: "2017-07-27",
    daysSinceLaunch: 2190,
    avgPlayers: 45000,
    peakPlayers: 70000,
  },

  // Hunt: Showdown — slow burn, loyal niche audience
  {
    game: "Hunt: Showdown",
    launchDate: "2019-08-27",
    daysSinceLaunch: 0,
    avgPlayers: 12000,
    peakPlayers: 18000,
  },
  {
    game: "Hunt: Showdown",
    launchDate: "2019-08-27",
    daysSinceLaunch: 180,
    avgPlayers: 10000,
    peakPlayers: 15000,
  },
  {
    game: "Hunt: Showdown",
    launchDate: "2019-08-27",
    daysSinceLaunch: 365,
    avgPlayers: 11000,
    peakPlayers: 17000,
  },
  {
    game: "Hunt: Showdown",
    launchDate: "2019-08-27",
    daysSinceLaunch: 730,
    avgPlayers: 14000,
    peakPlayers: 22000,
  },
  {
    game: "Hunt: Showdown",
    launchDate: "2019-08-27",
    daysSinceLaunch: 1095,
    avgPlayers: 18000,
    peakPlayers: 28000,
  },
  {
    game: "Hunt: Showdown",
    launchDate: "2019-08-27",
    daysSinceLaunch: 1460,
    avgPlayers: 16000,
    peakPlayers: 25000,
  },

  // Gray Zone Warfare — massive hype, steep drop-off
  {
    game: "Gray Zone Warfare",
    launchDate: "2024-04-30",
    daysSinceLaunch: 0,
    avgPlayers: 42000,
    peakPlayers: 57000,
  },
  {
    game: "Gray Zone Warfare",
    launchDate: "2024-04-30",
    daysSinceLaunch: 30,
    avgPlayers: 18000,
    peakPlayers: 28000,
  },
  {
    game: "Gray Zone Warfare",
    launchDate: "2024-04-30",
    daysSinceLaunch: 60,
    avgPlayers: 9000,
    peakPlayers: 14000,
  },
  {
    game: "Gray Zone Warfare",
    launchDate: "2024-04-30",
    daysSinceLaunch: 90,
    avgPlayers: 5500,
    peakPlayers: 8000,
  },
  {
    game: "Gray Zone Warfare",
    launchDate: "2024-04-30",
    daysSinceLaunch: 180,
    avgPlayers: 3200,
    peakPlayers: 5000,
  },
  {
    game: "Gray Zone Warfare",
    launchDate: "2024-04-30",
    daysSinceLaunch: 365,
    avgPlayers: 2100,
    peakPlayers: 3500,
  },

  // Arena Breakout: Infinite — F2P spike then stabilized
  {
    game: "Arena Breakout: Infinite",
    launchDate: "2024-08-13",
    daysSinceLaunch: 0,
    avgPlayers: 48000,
    peakPlayers: 66000,
  },
  {
    game: "Arena Breakout: Infinite",
    launchDate: "2024-08-13",
    daysSinceLaunch: 30,
    avgPlayers: 22000,
    peakPlayers: 35000,
  },
  {
    game: "Arena Breakout: Infinite",
    launchDate: "2024-08-13",
    daysSinceLaunch: 60,
    avgPlayers: 16000,
    peakPlayers: 26000,
  },
  {
    game: "Arena Breakout: Infinite",
    launchDate: "2024-08-13",
    daysSinceLaunch: 90,
    avgPlayers: 14000,
    peakPlayers: 22000,
  },
  {
    game: "Arena Breakout: Infinite",
    launchDate: "2024-08-13",
    daysSinceLaunch: 180,
    avgPlayers: 12000,
    peakPlayers: 19000,
  },
  {
    game: "Arena Breakout: Infinite",
    launchDate: "2024-08-13",
    daysSinceLaunch: 365,
    avgPlayers: 10000,
    peakPlayers: 16000,
  },

  // ARC Raiders — biggest launch in genre history, rapid decline
  {
    game: "ARC Raiders",
    launchDate: "2025-10-30",
    daysSinceLaunch: 0,
    avgPlayers: 285000,
    peakPlayers: 481966,
  },
  {
    game: "ARC Raiders",
    launchDate: "2025-10-30",
    daysSinceLaunch: 14,
    avgPlayers: 145000,
    peakPlayers: 210000,
  },
  {
    game: "ARC Raiders",
    launchDate: "2025-10-30",
    daysSinceLaunch: 30,
    avgPlayers: 88000,
    peakPlayers: 130000,
  },
  {
    game: "ARC Raiders",
    launchDate: "2025-10-30",
    daysSinceLaunch: 60,
    avgPlayers: 45000,
    peakPlayers: 72000,
  },
  {
    game: "ARC Raiders",
    launchDate: "2025-10-30",
    daysSinceLaunch: 90,
    avgPlayers: 28000,
    peakPlayers: 45000,
  },

  // Marathon — just launched, story still being written
  {
    game: "Marathon",
    launchDate: "2026-03-05",
    daysSinceLaunch: 0,
    avgPlayers: 58000,
    peakPlayers: 86000,
  },
  {
    game: "Marathon",
    launchDate: "2026-03-05",
    daysSinceLaunch: 10,
    avgPlayers: 32000,
    peakPlayers: 51000,
  },
];

