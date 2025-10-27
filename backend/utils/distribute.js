function distribute(items, agents) {
  // evenly split tasks among agents.
  const n = items.length; //total number of tasks.
  const k = agents.length; //total number of agents.
  const base = Math.floor(n / k); //Minimum number of tasks each agent will get.
  const rem = n % k; //remainder tasks that don’t fit evenly.
  // Initializes result array: one object per agent with their items array empty.
  const result = agents.map(a => ({ agent: a, items: [] }));
  let idx = 0; //Index counter for tracking position in items array.
  // Loops over each agent.
  for (let i = 0; i < k; i++) {
    // Calculates how many tasks this agent should get:
    const count = base + (i < rem ? 1 : 0);
    // Loops count times and pushes tasks from items to the current agent’s
    for (let j = 0; j < count; j++) result[i].items.push(items[idx++]);
  }
  return result;
}
module.exports = distribute;
