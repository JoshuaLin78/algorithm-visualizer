
// when "run dfs" button is clicked
document.getElementById("runBtn").addEventListener("click", async () => {
  
  // fetch DFS steps from server
  const response = await fetch("/run_dfs");
  const steps = await response.json();
  console.log("DFS steps:", steps);

  // reset all nodes to unvisited
  document.querySelectorAll(".node").forEach(node => {
    node.classList.remove("visited");
  });

  // animate nodes in order
  for (let i = 0; i < steps.length; i++) {
    const nodeId = steps[i];
    const node = document.getElementById(nodeId);

    if (node) {
      node.classList.add("visited"); // change color
      await new Promise(r => setTimeout(r, 1000)); // wait 1 second
    }
  }
});
