export function getLoginUrl(): string {
  const env = process.env.ENV || 'qa';

  const urls: Record<string, string> = {
    qa: 'https://qa.knowyourbuilding.com/org70/login',
    staging: 'https://staging.knowyourbuilding.com/nucleus/login',
    prod: 'https://enlite.knowyourbuilding.com/belimo/login'
  };

  return urls[env];
}

