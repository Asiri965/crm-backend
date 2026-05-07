const Lead = require("../models/Lead");

//@desc Get dashboard summary stats
//@route GET /api/dashboard
//@access Private
const getDashboardStats = async (req, res) => {
  try {
    const totalLeads = await Lead.countDocuments();
    const newLeads = await Lead.countDocuments({ status: "New" });
    const qualifiedLeads = await Lead.countDocuments({ status: "Qualified" });
    const wonLeads = await Lead.countDocuments({ status: "Won" });
    const lostLeads = await Lead.countDocuments({ status: "Lost" });

    const totalValueAgg = await Lead.aggregate([
      {
        $group: {
          _id: null,
          totalValue: {
            $sum: "$dealValue",
          },
        },
      },
    ]);

    const totalEstimatedValue =
      totalValueAgg.length > 0 ? totalValueAgg[0].totalValue : 0;

    const wonValueAgg = await Lead.aggregate([
      { $match: { status: "Won" } },
      { $group: { _id: null, wonValue: { $sum: "$dealValue" } } },
    ]);

    const totalWonValue = wonValueAgg.length > 0 ? wonValueAgg[0].wonValue : 0;

    res.status(200).json({
      success: true,
      data: {
        totalLeads,
        newLeads,
        qualifiedLeads,
        wonLeads,
        lostLeads,
        totalEstimatedValue,
        totalWonValue,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getDashboardStats,
};
