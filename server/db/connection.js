import { MongoClient } from "mongodb";

const uri = "mongodb+srv://anvinh_db_user:Anvinh123@cluster0.nsoct8n.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const client = new MongoClient(uri);

let db = null;

async function connectToDb() {
  try {
    if (!db) {
      await client.connect();
      console.log(" Đã kết nối MongoDB qua MongoClient ");
      // Chọn đúng database SportStore
      db = client.db("SportStore");
    }
    return db;
  } catch (err) {
    console.error(" Lỗi kết nối:", err);
    throw err;
  }
}

export default connectToDb;