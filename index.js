import express from "express";
import mysql2 from "mysql2";
import methodOverride from "method-override";
import { v4 as uuidv4 } from 'uuid';
uuidv4();
import fileUpload from "express-fileupload";
import path from 'path';
import { fileURLToPath } from "url";


// creation of app :
const app = express();

// Defining port for app :
const PORT = 8080;

// starting app on port :
app.listen(PORT, (req, res) => {
  console.log(`app is listening on port : ${PORT}`);
});

// set to read form data :
app.use(express.urlencoded({extended:true}))

// setting mode to ejs :
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(methodOverride("_method"));

// file upload setting :
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(fileUpload({
  createParentPath: true
}))

// // sql portion :
const mysql = mysql2;

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  database: "Your_Database_name",
  password: "Your_Password",
});

// Creating home/dashboard route :
app.get("/", (req, res) => {
  const q = "SELECT * FROM product";
  try {
    connection.query(q, (err, products) => {
      if (err) throw err;
      res.render("dashboard.ejs", { products });
    });
  } catch (err) {
    console.log(err);
  }
});

// Creating single view route:
app.get("/product/:id", (req, res) => {
  const { id } = req.params;
  const q = `SELECT * FROM product WHERE id = '${id}'`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      const product = result[0];
      res.render("single.ejs", {product});
    });
  } catch (err) {
    console.log(err);
  }
});

// Creating edit route:
app.get("/edit/:id", (req, res) => {
  const { id } = req.params;
  const q = `SELECT * FROM product WHERE id = '${id}'`;
  try {
    connection.query(q, (err, result) => {
      if (err) throw err;
      const product = result[0];
      res.render("edit.ejs", {product});
    });
  } catch (err) {
    console.log(err);
  }
});

app.patch("/product/:id", (req, res) => {
    const {id} = req.params;
    const {newName, newDisc, newQuantity, newPrice} = req.body;
    const q = `UPDATE product SET name='${newName}', disc='${newDisc}', quantity='${newQuantity}', price='${newPrice}' WHERE id='${id}'`;
    try {
        connection.query(q, (err, result) => {
            if (err) throw err;
            res.redirect("/")
        })
    } catch (err) {
      console.log(err);
    }
})


// Creating store route :
app.get("/store", (req, res) => {
  const q = "SELECT * FROM product";
  try{
    connection.query(q, (err, products) => {
      if (err) throw err;
      res.render("store.ejs", {products})
    })
  }catch(err){
    console.log(err);
  }
})

// Creating add route : 
app.get("/add", (req, res) => {
  res.render("add.ejs")
})
app.post("/add/product", (req, res) => {
  console.log(req.body)
  // const {name, description, quantity, price} = req.body;
  // const file = req.files ? req.files.file : null;
  // const filePath = file ? `uploads/${Date.now()}${path.extname(file)}` : null;
  // const newProduct = [uuidv4(), filePath, name, description, quantity, price]
  // console.log(newProduct);
  // const q = "INSERT INTO product (id, file, name, disc, quantity, price) VALUES (?, ?, ?, ?, ?, ?)"
  // try{
  //   connection.query(q, newProduct, (err, result) => {
  //     if (err) throw err;
  //     if (file) {
  //       file.mv(filePath);
  //     }
  //     res.redirect("/");
  //   })
  // }catch(err){
  //   console.log(err);
  // }
})

// Creating delete route:
app.delete("/delete/:id", (req, res) => {
  const {id} = req.params;
  const q = `DELETE FROM product WHERE id = '${id}'`;
  try{
    connection.query(q, (err, result) => {
      if (err) throw err;
      res.redirect("/");
    })
  }catch(err){
    console.log(err);
  }
})