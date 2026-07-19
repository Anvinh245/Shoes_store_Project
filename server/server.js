import express from "express";
import multer from 'multer';
import cors from "cors";
import { ObjectId } from "mongodb";
import connectToDb from "./db/connection.js";
import menuData from './data/menu_v1.json' with { type: "json" };

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json());
app.use('/images', express.static('public/images'));
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'public/images/')
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname)
  }
});
const upload = multer({ storage: storage });

// 1. GET ALL PRODUCTS
app.get('/ShoesList/json', async (req, res) => {
  try {
    const db = await connectToDb();
    const products = await db.collection("products").find({}).toArray();
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Lỗi lấy dữ liệu", error: error.message });
  }
});

// GET 1 PRODUCT BY ID
app.get('/api/products/:id', async (req, res) => {
  const productId = req.params.id;
  try {
    const db = await connectToDb();
    let query;
    if (productId.length === 24) {
      query = { _id: new ObjectId(productId) };
    } else {
      query = { id: isNaN(productId) ? productId : Number(productId) };
    }

    const product = await db.collection("products").findOne(query);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: "Không tìm thấy sản phẩm! Thử ID khác xem sao." });
    }
  } catch (error) {
    res.status(500).json({ message: "Lỗi lấy sản phẩm", error: error.message });
  }
});

// SEARCH BY KEYWORD
app.get("/products/search/keyword", async (req, res) => {
  const searchValue = req.query.value;
  try {
    const db = await connectToDb();
    const products = await db.collection("products").find({
      $or: [
        { name: { $regex: searchValue, $options: "i" } },
        { brand: { $regex: searchValue, $options: "i" } },
        { "technicalSpecs.material": { $regex: searchValue, $options: "i" } },
        { "technicalSpecs.origin": { $regex: searchValue, $options: "i" } }
      ]
    }).toArray();

    res.json(products);
    console.log("Search results found:", products.length);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET MENU JSON
app.get('/menu', (req, res) => {
  res.json(menuData);
});

// 2. ADD NEW PRODUCT (POST)
app.post('/api/products', upload.single("imageFile"), async (req, res) => {
  try {
    const db = await connectToDb();
    const lastProduct = await db.collection("products")
      .find({ id: { $exists: true } })
      .sort({ id: -1 })
      .limit(1)
      .toArray();

    let newId = 1; // Default to 1 if empty
    if (lastProduct.length > 0 && !isNaN(lastProduct[0].id)) {
      newId = Number(lastProduct[0].id) + 1;
    }
    let tagsArray = [];
    if (req.body.tags) {
      tagsArray = req.body.tags.split(',').map(item => item.trim()).filter(item => item !== "");
    }

    const newProduct = {
      id: newId,
      name: req.body.name,
      price: Number(req.body.price),
      description: req.body.description,
      category: req.body.category,
      brand: req.body.brand || "Chưa Cập Nhật",
      tags: tagsArray,
      technicalSpecs: {
        material: req.body.material || "Chưa rõ",
        origin: req.body.origin || "Chưa rõ"
      },
      image: req.file ? "/images/" + req.file.filename : req.body.image
    };

    const result = await db.collection("products").insertOne(newProduct);
    res.status(201).json(result);
  } catch (error) {
    console.error(error);
    res.status(400).json({ message: "Lỗi thêm sản phẩm" });
  }
});

// 3. DELETE PRODUCT (DELETE)
app.delete('/api/products/:id', async (req, res) => {
  const productId = req.params.id;
  try {
    const db = await connectToDb();
    let query;

    if (productId.length === 24) {
      query = { _id: new ObjectId(productId) };
    } else {
      query = { id: isNaN(productId) ? productId : Number(productId) };
    }

    await db.collection("products").deleteOne(query);
    res.json({ message: "Xóa thành công!" });
  } catch (error) {
    res.status(500).json({ message: "Lỗi xóa sản phẩm" });
  }
});

// 4. UPDATE PRODUCT (PUT)
app.put('/api/products/:id', async (req, res) => {
  const productId = req.params.id;
  try {
    const db = await connectToDb();
    let query;

    if (productId.length === 24) {
      query = { _id: new ObjectId(productId) };
    } else {
      query = { id: isNaN(productId) ? productId : Number(productId) };
    }

    // Extract _id to prevent MongoDB from overwriting it
    const { _id, ...updateData } = req.body;

    await db.collection("products").updateOne(
      query,
      { $set: updateData }
    );
    res.json({ message: "Cập nhật thành công!" });
  } catch (error) {
    res.status(400).json({ message: "Lỗi cập nhật", error: error.message });
  }
});

app.get('/', (req, res) => res.send('Server chạy theo cấu trúc MongoClient!'));

app.listen(port, () => {
  console.log(` Server ready at: http://localhost:${port}`);
});