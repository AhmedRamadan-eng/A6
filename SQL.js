// CREATE TABLE sales (
//     ID INT PRIMARY KEY AUTO_INCREMENT,
//     productID INT NOT NULL,
//     quantitySold INT,
//     sale_date DATE,
//     CONSTRAINT FK_Sales_Product
//       FOREIGN KEY (productID) REFERENCES products(ID)
// )
//     )
//     CREATE TABLE products(
        
//     ID INT PRIMARY KEY AUTO_INCREMENT,
//     name varchar(100) ,
//     price decimal(10,2) ,
//     stockquantity int,
// supplieRID
//   CONSTRAINT FK_P_S FOREIGN KEY (supplieRID) REFERENCES suppliers(ID)  

    
//     )
//     CREATE TABLE suppliers(
    
//     ID INT PRIMARY KEY AUTO_INCREMENT,
//       name varchar(255) ,
//     NUMBER int (11) ,
//     COUNTACT INT,
//     )
//     ALTER TABLE products
// ADD Category VARCHAR(100)
// ALTER TABLE products
// DROP COLUMN Category
// ALTER TABLE Suppliers
// MODIFY COUNTACT VARCHAR(15);
// ALTER TABLE products
// MODIFY NAME VARCHAR(100) NOT null;
