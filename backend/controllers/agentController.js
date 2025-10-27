const Agent = require("../models/Agent");
const bcrypt = require("bcryptjs"); // bcrypt library is used for encripting the password

// Add agent
exports.addAgent = async (req, res) => {
  // validates the fields
  const { name, email, countryCode, mobile, password } = req.body;
  if (!name || !email || !mobile || !password || !countryCode) return res.status(400).json({ msg: "All fields required" });

  try {
    const exists = await Agent.findOne({ email });
    if (exists) return res.status(400).json({ msg: "Email already exists" });
    // Adds the agent
    const hashed = await bcrypt.hash(password, 10);
    const agent = await Agent.create({
      name,
      email,
      countryCode,
      mobile,
      password: hashed,
      createdBy: req.user.id
    });
    res.json(agent);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// List all agents for this user
exports.listAgents = async (req, res) => {
  try {
    const agents = await Agent.find({ createdBy: req.user.id }).select("-password");
    res.json(agents);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
