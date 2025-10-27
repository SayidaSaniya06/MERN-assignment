const express = require("express");
const router = express.Router();
const auth = require("../middleware/authMiddleware");
const { addAgent, listAgents } = require("../controllers/agentController");

// routs (endpoints) for adding agent and listing (getting) the tasks
router.post("/add", auth, addAgent);
router.get("/list", auth, listAgents);

module.exports = router;
