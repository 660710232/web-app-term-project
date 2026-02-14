const { MongoClient, ServerApiVersion } = require("mongodb");

const uri = "mongodb+srv://phantawong_p:0909318896Tt@cluster0.vx0xt.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// สร้าง client และเชื่อมต่อ MongoDB
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function connectDB() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB!");
    return client.db("Pongsatorn");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error);
    process.exit(1); // ปิดโปรแกรมหากเชื่อมต่อไม่ได้
  }
}

module.exports = connectDB;
