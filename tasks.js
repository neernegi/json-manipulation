// 1. Average budget of all ACTIVE campaigns from Marketing
export function getAverageBudgetOfActiveCampaigns(data) {

  // Find the Marketing department
  const marketing = data.departments.find((d) => d.name === "Marketing");

  // Get all active campaigns from all marketing teams
  const activeCampaigns = marketing.teams.flatMap((team) =>
    team.campaigns.filter((campaign) => campaign.active)
  );

  // Calculate average budget
  const avgCampaignBudget =
    activeCampaigns.reduce((sum, c) => sum + c.budget, 0) /
    activeCampaigns.length;

  return avgCampaignBudget;
}



// 2. -------- Get completed projects from Engineering department
export function getCompletedProjects(data) {
  // Find Engineering department
  const engineeringDept = data.departments.find(
    (dept) => dept.name === "Engineering"
  );

  // If Engineering department does not exist, return empty list
  if (!engineeringDept) return [];

  // Collect names of all completed projects across teams and  keep only completed projects and return project names
  return engineeringDept.teams.flatMap(
    (team) => team.projects?.filter((p) => p.completed).map((p) => p.name) || []
  );
}



// 3. Get single manager who has more running projects or campaigns with high budget
export function getManagerWithHighestBudget(data) {

  // Object to store manager statistics
  const managerStats = {};

  // Loop through all departments
  data.departments.forEach((dept) => {
    // Loop through all teams in a department
    dept.teams.forEach((team) => {
      const manager = team.lead.name;

      // Initialize manager entry if not present
      if (!managerStats[manager]) {
        managerStats[manager] = { runningCount: 0, totalBudget: 0 };
      }

      // Count ongoing (not completed) projects
      if (team.projects) {
        team.projects
          .filter((p) => !p.completed)
          .forEach((p) => {
            managerStats[manager].runningCount++;
            managerStats[manager].totalBudget += p.budget;
          });
      }

      // Count active campaigns
      if (team.campaigns) {
        team.campaigns
          .filter((c) => c.active)
          .forEach((c) => {
            managerStats[manager].runningCount++;
            managerStats[manager].totalBudget += c.budget;
          });
      }
    });
  });

  // Sort managers by running count, then by total budget
  const topManagerEntry = Object.entries(managerStats).sort(
    (a, b) =>
      b[1].runningCount - a[1].runningCount ||
      b[1].totalBudget - a[1].totalBudget
  )[0];

  // Return manager details
  return {
    name: topManagerEntry[0],
    runningCount: topManagerEntry[1].runningCount,
    totalBudget: topManagerEntry[1].totalBudget.toFixed(2),
  };
}



// 4. Return project names whose team members are the same
export function getProjectsWithSameTeamMembers(data) {
  // Find Engineering department
  const engineering = data.departments.find((d) => d.name === "Engineering");
  if (!engineering) return [];

  // Flatten all engineering projects into a single array
  const allProjects = engineering.teams.flatMap((team) => team.projects || []);

  const teamMap = {};

  allProjects.forEach((project) => {
    // Object to group projects by team members
    const key = project.team_members.slice().sort().join(",");

    // Group projects with the same team members
    if (!teamMap[key]) teamMap[key] = [];
    teamMap[key].push(project.name);
  });

  // Filter only groups having more than one project
  const sameTeamProjects = Object.values(teamMap).filter(
    (projects) => projects.length > 1
  );

  // Return flattened project names
  return sameTeamProjects.flat();
}
