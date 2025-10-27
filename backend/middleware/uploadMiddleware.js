const multer = require("multer"); // import multer for handling multipart/form-data (files).
const path = require("path");

// Creates a storage engine telling Multer where and how to save files.
const storage = multer.diskStorage({
  // Saves uploaded files into the uploads/ folder.
  // cb(null, "uploads/") → first argument is error (null = no error), second is destination path.
  destination: (req, file, cb) => cb(null, "uploads/"),
  // Generates a unique filename to prevent overwriting.
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});

const fileFilter = (req, file, cb) => {
  // Gets the file extension from the original filename (e.g., .csv).
  const ext = path.extname(file.originalname).toLowerCase();
  // If the file extension is allowed, call cb(null, true) → accept file.
  if ([".csv", ".xlsx", ".xls"].includes(ext)) cb(null, true);
  else cb(new Error("Only csv, xlsx or xls files are allowed"));
};

module.exports = multer({ storage, fileFilter });
