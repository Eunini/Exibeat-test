function defineConfig<T>(config: T): T {
  return config;
}

export default defineConfig({
  isProduction: process.env.NODE_ENV! === "production",
  authSecret: process.env.NEXTAUTH_SECRET!,
  database: {
    MONGO_URL: process.env.MONGO_URL!,
    MONGO_HOST: process.env.MONGO_HOST!,
    MONGO_DB_NAME: process.env.MONGO_DB_NAME!,
    MONGO_PASSWORD: process.env.MONGO_PASSWORD!,
    MONGO_USERNAME: process.env.MONGO_USERNAME!,
  },
});
