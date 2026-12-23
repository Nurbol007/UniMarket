const router=require("express").Router();
const auth=require("../middleware/authMiddleware");
const c=require("../controllers/productController");
router.get("/",c.getProducts);router.get("/:id",c.getProductById);
router.post("/",auth,c.createProduct);router.put("/:id",auth,c.updateProduct);router.delete("/:id",auth,c.deleteProduct);
module.exports=router;
