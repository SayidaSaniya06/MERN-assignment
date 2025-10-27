const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");
const { uploadCSV, getTasks } = require("../controllers/taskController");

// /upload- endipoint, auth - verifies the token, upload.single("file")- expects one file input and multer uploads and stores the file under req.file
router.post("/upload", auth, upload.single("file"), uploadCSV);
// /list - endpoint, auth - verifies token, getTasks - gets the list (a controller function handels the get list logic)
router.get("/list", auth, getTasks);

module.exports = router;
