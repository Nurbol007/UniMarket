const router=require("express").Router();
const pool=require("../db");
const auth=require("../middleware/authMiddleware");
router.get("/users",auth,async(req,res)=>{
 if(req.user.role!=="admin")return res.status(403).json({error:"Administrator access required"});
 try{res.json((await pool.query("SELECT id,name,email,role,created_at FROM users ORDER BY id DESC")).rows)}
 catch(e){console.error(e.message);res.status(500).json({error:"Failed to load users"})}
});
module.exports=router;
