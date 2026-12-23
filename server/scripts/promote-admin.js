// Local, deliberate administration only. Usage: node scripts/promote-admin.js your-email@example.com
const pool = require("../db");
async function main(){
 const email=(process.argv[2]||"").trim().toLowerCase();
 if(!email||email==="demo@example.com"){console.error("Provide your own registered email address.");process.exitCode=1;return}
 const result=await pool.query("UPDATE users SET role='admin' WHERE email=$1 RETURNING id,name,role",[email]);
 if(result.rowCount!==1){console.error("Account not found.");process.exitCode=1;return}
 console.table(result.rows);
}
main().catch(e=>{console.error(e.message);process.exitCode=1}).finally(()=>pool.end());
