const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const DEFAULT_LOCAL_URI = "mongodb://127.0.0.1:27017/shopmanager";

const buildMongoUri = () => {
  const uri = process.env.MONGODB_URI || "";
  const password = process.env.MONGODB_PASSWORD || "";

  if (!uri) {
    return "";
  }

  if (uri.includes("<db_password>")) {
    if (!password) {
      return "";
    }

    return uri.replace("<db_password>", encodeURIComponent(password));
  }

  return uri;
};

const connectWithUri = async (uri) => {
  if (!uri) {
    throw new Error("No MongoDB connection URI configured");
  }

  const conn = await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 30000,
    connectTimeoutMS: 30000,
    tls: true,
    retryWrites: true,
    w: "majority",
  });

  console.log(`MongoDB connected: ${conn.connection.host}`);
};

const connectDB = async () => {
  const configuredUri = buildMongoUri();
  const candidateUris = configuredUri ? [configuredUri] : [DEFAULT_LOCAL_URI];

  if (candidateUris.length === 0) {
    console.warn("No MongoDB URI configured. Set MONGODB_URI or start a local MongoDB server.");
    return;
  }

  for (const uri of candidateUris) {
    try {
      await connectWithUri(uri);
      return;
    } catch (error) {
      const message = error?.message || "";
      console.error(`MongoDB connection failed for ${uri}: ${message}`);

      if (message.includes("querySrv") || message.includes("ECONNREFUSED") || message.includes("ENOTFOUND")) {
        console.error("This usually means the MongoDB server is not reachable. Check Atlas network access or start a local MongoDB instance.");
      }
    }
  }

  console.log("Retrying connection in 15 seconds...");
  setTimeout(connectDB, 15000);
};

module.exports = connectDB;
