import 'dotenv/config';

export default {
  expo: {
    name: "FactFlow",
    slug: "factflow",
    version: "1.0.0",
    orientation: "portrait",
    platforms: ["ios", "android", "web"],
    ios: {
      bundleIdentifier: "com.factflow.app"
    },
    android: {
      package: "com.factflow.app"
    },
    extra: {
      SUPABASE_URL: process.env.SUPABASE_URL,
      SUPABASE_ANON_KEY: process.env.SUPABASE_ANON_KEY,
      NEWS_API_KEY: process.env.NEWS_API_KEY,
      OPENAI_API_KEY: process.env.OPENAI_API_KEY,
    }
  }
};
