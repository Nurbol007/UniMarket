const pool=require("../db");
const validId=id=>Number.isSafeInteger(id)&&id>0&&id<=2147483647;
const validProduct=b=>{
 const {title,description,price,category,condition,image_url,contact,status}=b;
 let imageOK=image_url==null||image_url==="";
 if(!imageOK&&typeof image_url==="string"&&image_url.length<=2000){try{imageOK=["http:","https:"].includes(new URL(image_url).protocol)}catch{}}
 return typeof title==="string"&&title.trim().length>0&&title.trim().length<=150&&typeof description==="string"&&description.trim().length>0&&description.length<=5000&&
 (typeof price==="number"||typeof price==="string")&&Number.isFinite(Number(price))&&Number(price)>=0.01&&Number(price)<=9999999999.99&&
 typeof category==="string"&&category.trim().length>0&&category.length<=50&&["new","used"].includes(condition)&&imageOK&&
 (contact==null||(typeof contact==="string"&&contact.length<=250))&&(status==null||["available","sold"].includes(status));
};
const fields=b=>[b.title.trim(),b.description.trim(),Number(b.price),b.category.trim(),b.condition,b.image_url||null,b.contact?.trim()||null];
const fail=(res,e)=>{console.error("Product request:",e.message);return res.status(500).json({error:"Server error"})};
const select="SELECT products.*,users.name AS seller_name FROM products JOIN users ON products.user_id=users.id";
exports.getProducts=async(req,res)=>{try{res.json((await pool.query(select+" ORDER BY products.id DESC")).rows)}catch(e){fail(res,e)}};
exports.getProductById=async(req,res)=>{const id=Number(req.params.id);if(!validId(id))return res.status(400).json({error:"Invalid product ID"});try{const {rows}=await pool.query(select+" WHERE products.id=$1",[id]);return rows.length?res.json(rows[0]):res.status(404).json({error:"Product not found"})}catch(e){fail(res,e)}};
exports.createProduct=async(req,res)=>{
 const b=req.body||{};if(!validProduct(b))return res.status(400).json({error:"Invalid product data"});
 try{const {rows}=await pool.query("INSERT INTO products(user_id,title,description,price,category,condition,image_url,contact) VALUES($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *",[req.user.id,...fields(b)]);res.status(201).json({message:"Product created successfully",product:rows[0]})}catch(e){fail(res,e)}
};
exports.updateProduct=async(req,res)=>{
 const id=Number(req.params.id),b=req.body||{};if(!validId(id)||!validProduct(b))return res.status(400).json({error:"Invalid product data or ID"});
 try{
 const {rows}=await pool.query("UPDATE products SET title=$1,description=$2,price=$3,category=$4,condition=$5,image_url=$6,contact=$7,status=COALESCE($8,status) WHERE id=$9 AND (user_id=$10 OR $11::boolean) RETURNING *",[...fields(b),b.status||null,id,req.user.id,req.user.role==="admin"]);
 if(!rows.length){const found=await pool.query("SELECT 1 FROM products WHERE id=$1",[id]);return res.status(found.rowCount?403:404).json({error:found.rowCount?"Permission denied":"Product not found"})}
 res.json({message:"Product updated successfully",product:rows[0]})
 }catch(e){fail(res,e)}
};
exports.deleteProduct=async(req,res)=>{
 const id=Number(req.params.id);if(!validId(id))return res.status(400).json({error:"Invalid product ID"});
 try{const result=await pool.query("DELETE FROM products WHERE id=$1 AND (user_id=$2 OR $3::boolean) RETURNING id",[id,req.user.id,req.user.role==="admin"]);
 if(!result.rowCount){const found=await pool.query("SELECT 1 FROM products WHERE id=$1",[id]);return res.status(found.rowCount?403:404).json({error:found.rowCount?"Permission denied":"Product not found"})}res.status(204).end()}catch(e){fail(res,e)}
};
