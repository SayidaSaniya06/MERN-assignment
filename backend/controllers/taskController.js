const fs = require("fs"); //File System module to access files
const csvParser = require("csv-parser"); // CSV library to parse the csv file
const Agent = require("../models/Agent"); 
const Task = require("../models/Task");
const distribute = require("../utils/distribute"); //Imports the function that splits CSV rows evenly among agents.

// Upload CSV and distribute tasks
exports.uploadCSV = async (req, res) => {
  try {
    // Checks if multer stored a file
    if (!req.file) return res.status(400).json({ msg: "No file uploaded" });

    // Queries the Agent collection for all agents created by the logged-in user
    const agents = await Agent.find({ createdBy: req.user.id });
    if (agents.length === 0) return res.status(400).json({ msg: "No agents found" });

   // DELETE all old tasks for this admin’s agents (replace previous upload)
    await Task.deleteMany({ agent: { $in: agents.map(a => a._id) } });

    // Initializes an array to store CSV rows as JS objects.
    const results = [];
    // Opens a read stream for the uploaded file
    fs.createReadStream(req.file.path)
    // Pipes the file stream through csv-parser to convert CSV rows into objects.
      .pipe(csvParser())
      // For each row in CSV, push the parsed object into results
      .on("data", (data) => results.push(data))
      // Once the entire CSV is read, this callback runs
      .on("end", async () => {
        // Validate CSV columns
        const first = results[0] || {};
        if (!("FirstName" in first && "Phone" in first && "Notes" in first))
          return res.status(400).json({ msg: "CSV missing required columns" });

        // results (all CSV rows) and list of agent IDs
        const distributed = distribute(results, agents.map(a => a._id));

        // Loops through each agent’s assigned items.
        // Creates a Task document for each CSV row.
        // Adds the created task to saved array (for counting).
        
        const saved = [];
        for (const d of distributed) {
          for (const r of d.items) {
            const t = await Task.create({
              firstName: r.FirstName,
              phone: r.Phone,
              notes: r.Notes,
              agent: d.agent
            });
            saved.push(t);
          }
        }

        // Deletes the uploaded CSV from uploads/ to clean up storage.
        fs.unlinkSync(req.file.path);
        res.json({ msg: "Tasks distributed", count: saved.length });
      });
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};

// List tasks grouped by agent
exports.getTasks = async (req, res) => {
  try {
    // Fetches all agents created by the admin.
    const agents = await Agent.find({ createdBy: req.user.id }).select("-password");
    // Excludes the password field using .select("-password").
    // Fetches all tasks assigned to those agents.
    const tasks = await Task.find({ agent: { $in: agents.map(a => a._id) } });

    // Loops through agents and groups tasks per agent.
    const grouped = agents.map(a => ({
      agent: a,
      tasks: tasks.filter(t => t.agent.toString() === a._id.toString())
    }));

    res.json(grouped);
  } catch (err) {
    res.status(500).json({ msg: err.message });
  }
};
