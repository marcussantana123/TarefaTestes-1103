const {Router} = require("express");
const { route } = require("../app");
const livroRouter = require("./livroRoutes");

const router = Router();
router.use("/livros", livroRouter);
module.exports  = router;