
const { MongoClient, ServerApiVersion } = require('mongodb');

const uri = "mongodb://admin:M0fKDGFu2v5B5jLp@ac-ivww3aw-shard-00-00.hx6muj8.mongodb.net:27017,ac-ivww3aw-shard-00-01.hx6muj8.mongodb.net:27017,ac-ivww3aw-shard-00-02.hx6muj8.mongodb.net:27017/?ssl=true&replicaSet=atlas-12hq4b-shard-0&authSource=admin&appName=Cluster0";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
  },
});

async function run() {
  try {
    await client.connect();
    console.log("Connected!");

    await client.db("admin").command({ ping: 1 });
    console.log("Ping successful");
  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

run();