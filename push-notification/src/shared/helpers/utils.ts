export function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const notificationTitles = [
  '🚀 Big News!',
  '📢 New Update!',
  '📰 Just In!',
  '✨ Latest News!',
  '🔥 Hot News!',
  '⚡ Breaking News!',
  '🌟 New Alert!',
  '📣 Heads Up!',
  '💡 News Flash!',
  '🗞️ Fresh News!',
];

export const getRandomTitle = () => {
  const randomIndex = Math.floor(Math.random() * notificationTitles.length);
  return notificationTitles[randomIndex];
};
