require("dotenv").config();
const express=require("express");
const cors=require("cors");
const pool=require("./db");
const app=express();
const PORT=process.env.PORT||3000;
if(!process.env.JWT_SECRET||!process.env.DATABASE_URL)throw new Error("DATABASE_URL and JWT_SECRET are required in server/.env");
const origins=(process.env.CORS_ORIGINS||"http://localhost:5173,http://127.0.0.1:5173").split(",").map(s=>s.trim()).filter(Boolean);
app.use(cors({origin:origins}));
app.use(express.json({limit:"32kb"}));
app.get("/",(req,res)=>res.json({message:"Welcome to UniMarket API"}));
app.get("/api/health",async(req,res)=>{try{await pool.query("SELECT 1");res.json({status:"OK",project:"UniMarket",server:"Express",database:"PostgreSQL"})}catch{res.status(503).json({status:"ERROR",database:"Disconnected"})}});
app.use("/api/auth",require("./routes/authRoutes"));
app.use("/api/products",require("./routes/productRoutes"));
app.use("/api/favorites",require("./routes/favoriteRoutes"));
app.use("/api/admin",require("./routes/adminRoutes"));
app.use((req,res)=>res.status(404).json({error:"Route not found"}));
app.use((err,req,res,next)=>{if(err.type==="entity.parse.failed")return res.status(400).json({error:"Invalid JSON"});if(err.type==="entity.too.large")return res.status(413).json({error:"Request too large"});console.error(err.message);res.status(500).json({error:"Internal server error"})});
async function start(){
 try{
  // Additive schema migration. Does not delete existing data.
  await pool.query("ALTER TABLE products ADD COLUMN IF NOT EXISTS contact VARCHAR(250)");
  app.listen(PORT,()=>console.log("UniMarket API running on http://localhost:"+PORT));
 }catch(error){console.error("Startup failed:",error.message);process.exitCode=1;await pool.end()}
}
start();
