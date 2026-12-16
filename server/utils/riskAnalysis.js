const analyzeProjectRisk = (project) => {
  const risks = [];

  const totalBudget = project.totalBudget || 0;
  const spentAmount = project.spentAmount || 0;

  const budgetUtilization =
    totalBudget > 0
      ? (spentAmount / totalBudget) * 100
      : 0;

  // 1. Budget risk
  if (spentAmount > totalBudget) {
    risks.push({
      type: 'budget',
      severity: 'critical',
      message: 'Project has exceeded its allocated budget'
    });
  } else if (budgetUtilization >= 80) {
    risks.push({
      type: 'budget',
      severity: 'high',
      message: 'Project has used at least 80% of its budget'
    });
  }

  // 2. Deadline risk
  let daysRemaining = null;

  if (project.deadline) {
    // Use Indian Standard Time for the current calendar date
    const IST_OFFSET = 330 * 60 * 1000;
    const currentDate = new Date(Date.now() + IST_OFFSET);
    const deadline = new Date(project.deadline);

currentDate.setUTCHours(0, 0, 0, 0);
deadline.setUTCHours(0, 0, 0, 0);
    daysRemaining = Math.ceil(
      (deadline - currentDate) /
      (1000 * 60 * 60 * 24)
    );

    if (project.status !== 'completed') {
      if (daysRemaining < 0) {
        risks.push({
          type: 'deadline',
          severity: 'critical',
          message: `Project is overdue by ${Math.abs(daysRemaining)} day(s)`
        });
      } else if (daysRemaining <= 7) {
        risks.push({
          type: 'deadline',
          severity: 'high',
          message: `Project deadline is in ${daysRemaining} day(s)`
        });
      }
    }
  }

  // 3. Material shortage risk
  const materialShortages = (project.materials || [])
    .filter(
      (material) =>
        material.availableQuantity <
        material.requiredQuantity
    )
    .map((material) => ({
      name: material.name,
      requiredQuantity: material.requiredQuantity,
      availableQuantity: material.availableQuantity,
      shortage:
        material.requiredQuantity -
        material.availableQuantity,
      unit: material.unit
    }));

  if (
    materialShortages.length > 0 &&
    project.status !== 'completed'
  ) {
    risks.push({
      type: 'material',
      severity: 'high',
      message: `${materialShortages.length} material(s) have insufficient stock`
    });
  }

  // 4. Determine overall risk level
  let riskLevel = 'low';

  if (risks.some((risk) => risk.severity === 'critical')) {
    riskLevel = 'critical';
  } else if (risks.length >= 2) {
    riskLevel = 'high';
  } else if (risks.length === 1) {
    riskLevel = 'medium';
  }

  return {
    riskLevel,
    risks,
    budgetUtilization: Number(
      budgetUtilization.toFixed(2)
    ),
    remainingBudget: totalBudget - spentAmount,
    daysRemaining,
    materialShortages
  };
};

module.exports = { analyzeProjectRisk };