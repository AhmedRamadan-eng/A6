





const express = require('express');
const mysql = require('mysql2');

const app = express();
app.use(express.json());

const port = 5000;

const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "products_app"
});

connection.connect((err) => {
    if (err) {
        console.log(err);
        return;
    }
    console.log("database connected");
});

app.post('/auth/suppliers', (req, res) => {
    let { name, NUMBER, CONTACT } = req.body;

    connection.query(
        `INSERT INTO suppliers(name, NUMBER, CONTACT) VALUES('${name}', '${NUMBER}', ${CONTACT})`,
        (err, result) => {
            if (err) {
                console.log(err);
                return res.json({ message: 'suppliers registration failed', error: err });
            }
            if (result && result.affectedRows) {
                res.json({ message: 'suppliers registered successfully' });
            } else {
                res.json({ message: 'suppliers registration failed' });
            }
        }
    );
});

app.post("/auth/products", (req, res) => {
    let { name, price, stockquantity, supplierID } = req.body;

    connection.query(
        `INSERT INTO products(name, price, stockquantity, supplierID) 
         VALUES('${name}', '${price}', '${stockquantity}', '${supplierID}')`,
        (err, result) => {
            if (err) {
                console.log(err);
                return res.json({ message: 'product registration failed', error: err });
            }
            if (result && result.affectedRows) {
                res.json({ message: 'product registered successfully' });
            } else {
                res.json({ message: 'product registration failed' });
            }
        }
    );
});
app.post("/auth/sales", (req, res) => {
    let { 	productID,	quantitySold,sale_date } = req.body;

    connection.query(
        `INSERT INTO sales(productID, quantitySold, sale_date) 
         VALUES('${productID}', '${quantitySold}', '${sale_date}')`,
        (err, result) => {
            if (err) {
                console.log(err);
                return res.json({ message: 'seles registration failed', error: err });
            }
            if (result && result.affectedRows) {
                res.json({ message: 'seles registered successfully' });
            } else {
                res.json({ message: 'seles registration failed' });
            }
        }
    );
});
app.get('/get_all_products',(req,res)=>{
    connection.query('SELECT name FROM `products` ',(err,result)=>{
        if(err){
            console.log(err);
           return res.status(500).send('Error retrieving prodects',err)
        }else{
            return res.status(200).json({
                products:result
            })
        }
    })
})
app.get("/get_prodects_by_name",(req,res)=>{
let {name}=req.body;
  connection.query(`SELECT * FROM products WHERE name='${name}'`, (err, result) => {
    if (err) {
        console.log(err);
        res.json({message:"internal server error"})
        return
    }else{
if(result.length>0){
    res.json({message:"login  successful ",result})
}else{
    res.json({message:"prodects not fond"})
}
    }
})
});
app.get('/get_total_sales',(req,res)=>{
    connection.query('SELECT p.ID, p.name, SUM(s.quantitySold) AS totalSold FROM sales AS s JOIN products AS p ON s.productID = p.ID GROUP BY p.ID, p.name',
       (err,result)=>{
        if(err){
            console.log(err);
           return res.status(500).send('Error total-sales',err)
        }else{
            return res.status(200).json({
              total_sales:result
            })
        }
    })
})
app.get('/get_highest_stock',(req,res)=>{
    connection.query("SELECT * FROM sales WHERE quantitySold = (SELECT MAX(quantitySold) FROM sales)",(err,result)=>{
        if(err){
            console.log(err);
           return res.status(500).send('Error highest-stock',err)
        }else{
            return res.status(200).json({
              highest_stock:result
            })
        } 
    })
})
app.get("/products/never_sold", (req, res) => {

  connection.query("SELECT p.* FROM products p LEFT JOIN sales s ON p.ID = s.productID WHERE s.productID IS NULL ", (err, result) => {
   if(err){
            console.log(err);
           return res.status(500).send('Error never-sold',err)
        }else{
            return res.status(200).json({
              never_sold:result
            })
        } 
  });
});
app.patch('/prodects/Update_by_id/:prodectid',(req,res)=>{
let{prodectid}=req.params;
let{price}=req.body;
connection.query(
  `UPDATE products SET price='${price}' WHERE id=${prodectid}`,
  (err, result) => {
    if (err){
        console.log(err);
        res.json({message:"internal server error"})
        return
    }else{
console.log(result.affectedRows);

    }if(result.affectedRows>0){
        res.json({message:"products update successful "})
    }else{
        res.json({message:"products update successful"})
    }
  }
)})
app.delete('/delet/prodects_by_id/:prodectid',(req,res)=>{
    let { prodectid } = req.params;

    connection.query(`DELETE FROM products WHERE id=${prodectid}`,(err,result)=>{
        if(err){
            console.log(err);
            res.json({message:"internal server error"})
        }else{
            if(result.affectedRows>0){
                res.json({message:"prodect deleted successfully"});
            }else{
                res.json({ message: 'product deleted failed' });
            }
        }
    })
})
app.get("/sales/details", (req, res) => {

connection.query("SELECT s.ID AS saleID, s.productID, s.quantitySold, s.sale_date, p.name AS productName, p.price AS productPrice, p.stockquantity  FROM sales s JOIN products p ON s.productID = p.ID",
    (err,result)=>{
        if(err){
            console.log(err);
           return res.status(500).send('Error details_sales',err)
        }else{
            return res.status(200).json({
              details_sales:result
            })
        } 
    }
)


})
app.get('/suppliers/:char', (req, res) => {
 let letter = req.params.char;

    connection.query(
        `SELECT * FROM suppliers WHERE name LIKE '${letter}%'`,
        (err, result) => {
            if (err) {
                console.log(err);
                return res.status(500).send('Error suppliers');
            } else {
                return res.status(200).json({
                    suppliers: result
                });
            }
        }
    );
});

app.listen(port, () => {
    console.log(`Server running at http://localhost:5000`);
});








