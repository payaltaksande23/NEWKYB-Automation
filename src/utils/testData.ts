import users from "../../test-data/users.json";

export function getCredentials() {
  const env = process.env.ENV || "qa";

  const creds = (users as any)[env];

  if (!creds) {
    throw new Error(`No credentials found for ENV=${env}`);
  }

  return creds;
}

