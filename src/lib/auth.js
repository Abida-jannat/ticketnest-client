import dns from "node:dns";
import { betterAuth } from "better-auth";
import { jwt } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

try {
  dns.setServers(["8.8.8.8", "8.8.4.4"]);
} catch {

}

const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db(process.env.AUTH_DB_NAME);

const appUrl = (process.env.BETTER_AUTH_URL || "http://localhost:3000").replace(/\/$/, "");

export const auth = betterAuth({
  baseURL: appUrl,
  trustedOrigins: [appUrl, "http://localhost:3000", "https://*.vercel.app"],
  emailAndPassword: { enabled: true },
  database: mongodbAdapter(db, { client }),

  user: {
    additionalFields: {

      role: { type: "string", defaultValue: "user", required: false, input: false },
      isFraud: { type: "boolean", defaultValue: false, required: false, input: false },
    },
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },


  plugins: [jwt()],
});