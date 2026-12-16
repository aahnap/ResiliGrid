const Project = require('../models/Project');
const {
  analyzeProjectRisk
} = require('../utils/riskAnalysis');

const getDashboard = async (req, res) => {
  try {
    const projects = await Project.find()
      .sort({ createdAt: -1 })
      .lean();

    const summary = {
      totalProjects: projects.length,
      activeProjects: 0,
      completedProjects: 0,
      planningProjects: 0,
      onHoldProjects: 0,
      delayedProjects: 0,
      atRiskProjects: 0,
      projectsWithMaterialShortages: 0,
      totalBudget: 0,
      totalSpent: 0,
      remainingBudget: 0,
      budgetUtilization: 0
    };

    const statusDistribution = {
      planning: 0,
      active: 0,
      completed: 0,
      'on-hold': 0
    };

    const infrastructureDistribution = {
      transmission: 0,
      distribution: 0,
      substation: 0,
      generation: 0
    };

    const riskDistribution = {
      low: 0,
      medium: 0,
      high: 0,
      critical: 0
    };

    const alerts = [];

    const projectDetails = projects.map((project) => {
      const analysis = analyzeProjectRisk(project);

      summary.totalBudget += project.totalBudget || 0;
      summary.totalSpent += project.spentAmount || 0;

      statusDistribution[project.status]++;
      infrastructureDistribution[
        project.infrastructureType
      ]++;

      riskDistribution[analysis.riskLevel]++;

      if (
        analysis.daysRemaining !== null &&
        analysis.daysRemaining < 0 &&
        project.status !== 'completed'
      ) {
        summary.delayedProjects++;
      }

      if (analysis.riskLevel !== 'low') {
        summary.atRiskProjects++;
      }

      if (
        analysis.materialShortages.length > 0 &&
        project.status !== 'completed'
      ) {
        summary.projectsWithMaterialShortages++;
      }

      analysis.risks.forEach((risk) => {
        alerts.push({
          projectId: project._id,
          projectName: project.name,
          location: project.location,
          ...risk
        });
      });

      return {
        ...project,
        ...analysis
      };
    });

    summary.activeProjects =
      statusDistribution.active;

    summary.completedProjects =
      statusDistribution.completed;

    summary.planningProjects =
      statusDistribution.planning;

    summary.onHoldProjects =
      statusDistribution['on-hold'];

    summary.remainingBudget =
      summary.totalBudget - summary.totalSpent;

    summary.budgetUtilization =
      summary.totalBudget > 0
        ? Number(
            (
              (summary.totalSpent /
                summary.totalBudget) *
              100
            ).toFixed(2)
          )
        : 0;

    const severityOrder = {
      critical: 0,
      high: 1,
      medium: 2,
      low: 3
    };

    alerts.sort(
      (a, b) =>
        severityOrder[a.severity] -
        severityOrder[b.severity]
    );

    res.status(200).json({
      summary,
      statusDistribution,
      infrastructureDistribution,
      riskDistribution,
      alerts,
      projects: projectDetails
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: 'Failed to retrieve dashboard data'
    });
  }
};

module.exports = { getDashboard };