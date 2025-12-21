const express = require("express");
const router = express.Router();
const db = require("../config/database");

router.get("/", async (req, res) => {
  try {
    const { months = 12 } = req.query;

    const [branches] = await db.query(
      "SELECT * FROM branches ORDER BY branch_name"
    );

    const [metricsData] = await db.query(
      `
      SELECT 
        bm.branch_id,
        bm.metric_type,
        bm.metric_month,
        bm.metric_value,
        mt.metric_name,
        mt.metric_description,
        u.unit_id,
        u.unit_code,
        u.unit_name,
        u.unit_symbol
      FROM branch_metrics bm
      JOIN metric_types mt ON bm.metric_type = mt.metric_type_id
      JOIN units u ON mt.unit_id = u.unit_id
      WHERE bm.metric_month >= DATE_SUB(CURDATE(), INTERVAL ? MONTH)
      ORDER BY bm.branch_id, bm.metric_type, bm.metric_month ASC
    `,
      [parseInt(months)]
    );

    const metricsByBranch = {};
    metricsData.forEach((m) => {
      if (!metricsByBranch[m.branch_id]) {
        metricsByBranch[m.branch_id] = {};
      }
      if (!metricsByBranch[m.branch_id][m.metric_type]) {
        metricsByBranch[m.branch_id][m.metric_type] = {
          metric_type_id: m.metric_type,
          metric_name: m.metric_name,
          metric_description: m.metric_description,
          unit: {
            unit_id: m.unit_id,
            unit_code: m.unit_code,
            unit_name: m.unit_name,
            unit_symbol: m.unit_symbol,
          },
          data: [],
        };
      }
      metricsByBranch[m.branch_id][m.metric_type].data.push({
        month: m.metric_month,
        value: parseFloat(m.metric_value),
      });
    });

    const result = {
      branches: branches.map((branch) => ({
        branch_id: branch.branch_id,
        branch_name: branch.branch_name,
        branch_code: branch.branch_code,
        city: branch.city,
        status: branch.status,
        metrics: metricsByBranch[branch.branch_id]
          ? Object.values(metricsByBranch[branch.branch_id]).sort(
              (a, b) => a.metric_type_id - b.metric_type_id
            )
          : [],
      })),
    };

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
