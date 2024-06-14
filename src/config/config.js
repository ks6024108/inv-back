import { config as conf } from "dotenv";

conf();

const _config = {
  port: process.env.PORT,
  databaseUrl: process.env.MONGO_CONNECTION_STRING,
  env: process.env.NODE_ENV,
  jwtsecret: process.env.JWT_SECRET,
  adminpassword: process.env.ADMIN_PASSWORD,
};

export const config = Object.freeze(_config);
