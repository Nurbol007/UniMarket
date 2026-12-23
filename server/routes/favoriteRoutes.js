const router=require("express").Router();
const pool=require("../db");
const auth=require("../middleware/authMiddleware");
router.use(auth);
const idOf=req=>{const id=Number(req.params.id);return Number.isSafeInteger(id)&&id>0&&id<=2147483647?id:null};
router.get("/",async(req,res)=>{
 try{const {rows}=await pool.query("SELECT p.*,u.name AS seller_name FROM favorites f JOIN products p ON f.product_id=p.id JOIN users u ON p.user_id=u.id WHERE f.user_id=$1 ORDER BY f.created_at DESC",[req.user.id]);res.json(rows)}
 catch(e){console.error(e.message);res.status(500).json({error:"Failed to load favorites"})}
});
router.post("/:id",async(req,res)=>{
 const id=idOf(req);if(!id)return res.status(400).json({error:"Invalid product ID"});
 try{const result=await pool.query("INSERT INTO favorites(user_id,product_id) SELECT $1,id FROM products WHERE id=$2 ON CONFLICT(user_id,product_id) DO NOTHING RETURNING id",[req.user.id,id]);
 if(!result.rowCount){const found=await pool.query("SELECT 1 FROM products WHERE id=$1",[id]);if(!found.rowCount)return res.status(404).json({error:"Product not found"})}
 res.status(result.rowCount?201:200).json({message:"Listing saved"})
 }catch(e){console.error(e.message);res.status(500).json({error:"Failed to save favorite"})}
});
router.delete("/:id",async(req,res)=>{const id=idOf(req);if(!id)return res.status(400).json({error:"Invalid product ID"});try{await pool.query("DELETE FROM favorites WHERE user_id=$1 AND product_id=$2",[req.user.id,id]);res.status(204).end()}catch(e){console.error(e.message);res.status(500).json({error:"Failed to remove favorite"})}});
module.exports=router;
