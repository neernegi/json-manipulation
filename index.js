import { readJsonFile } from "./fileReader.js";
import {
  getAverageBudgetOfActiveCampaigns,
  getCompletedProjects,
  getManagerWithHighestBudget,
  getProjectsWithSameTeamMembers,
} from "./tasks.js";



// Runs all tasks
async function runAllTasks(filePath) {
  const data = await readJsonFile(filePath);
  if (!data) return;

  console.log("=== JSON Manipulation Results ===\n");

  // Task 1
  const avgBudget = getAverageBudgetOfActiveCampaigns(data);
  console.log(
    "1. Average budget of active campaigns (Marketing):",
    `$${avgBudget.toFixed(2)}`
  );

  // Task 2
  const completedProjects = getCompletedProjects(data);
  console.log(
    "2. Completed projects (Engineering):",
    completedProjects.length ? completedProjects.join(", ") : "None"
  );

  // Task 3
  const topManager = getManagerWithHighestBudget(data);
  console.log(
    "3. Manager with most running projects/campaigns and high budget:"
  );
  console.log(`   Name: ${topManager.name}`);
  console.log(`   Running Projects/Campaigns: ${topManager.runningCount}`);
  console.log(`   Total Budget: $${topManager.totalBudget}`);

  // Task 4
  const sameTeamProjects = getProjectsWithSameTeamMembers(data);
  console.log(
    "4. Projects with same team members:",
    sameTeamProjects.length ? sameTeamProjects.join(", ") : "None"
  );
}

// Run all tasks on test.json
runAllTasks("test.json");
