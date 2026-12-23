const jwt = require("jsonwebtoken");
const pool = require("../db");
module.exports = async (req,res,next)=>{
 const auth = req.headers.authorization;
 if(!auth || !auth.startsWith("Bearer "))return res.status(401).json({error:"Access token required"});
 let decoded;
 try{decoded=jwt.verify(auth.slice(7),process.env.JWT_SECRET,{algorithms:["HS256"]});if(!Number.isSafeInteger(decoded.id)||decoded.id<1)throw Error("Invalid ID")}
 catch{return res.status(401).json({error:"Invalid or expired token"})}
 try{
  const {rows}=await pool.query("SELECT id,role FROM users WHERE id=$1",[decoded.id]);
  if(!rows.length)return res.status(401).json({error:"Account no longer exists"});
  req.user=rows[0];next();
 }catch(e){console.error("Authentication database error:",e.message);res.status(503).json({error:"Database unavailable"})}
};
