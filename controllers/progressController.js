const { admin, db } = require("../config/firebase");

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim().length > 0;
}

async function upsertProgress(req, res) {
  try {
    const { userId, careerId, stepIndex } = req.body || {};

    if (!isNonEmptyString(userId) || !isNonEmptyString(careerId)) {
      return res.status(400).json({
        success: false,
        message: "userId and careerId are required."
      });
    }

    const normalizedCareerId = careerId.trim();
    const progressRef = db
      .collection("users")
      .doc(userId.trim())
      .collection("progress")
      .doc(normalizedCareerId);

    if (stepIndex === undefined || stepIndex === null) {
      await progressRef.set(
        {
          completedSteps: []
        },
        { merge: true }
      );

      return res.status(200).json({
        success: true,
        message: "Journey started successfully.",
        data: {
          userId: userId.trim(),
          careerId: normalizedCareerId,
          completedSteps: []
        }
      });
    }

    if (!Number.isInteger(stepIndex) || stepIndex < 0) {
      return res.status(400).json({
        success: false,
        message: "stepIndex must be a non-negative integer."
      });
    }

    await progressRef.set(
      {
        completedSteps: admin.firestore.FieldValue.arrayUnion(stepIndex)
      },
      { merge: true }
    );

    const latestDoc = await progressRef.get();
    const completedSteps = latestDoc.exists
      ? latestDoc.data().completedSteps || []
      : [];

    return res.status(200).json({
      success: true,
      message: "Step marked as completed.",
      data: {
        userId: userId.trim(),
        careerId: normalizedCareerId,
        completedSteps
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to update progress.",
      error: error.message
    });
  }
}

async function getProgress(req, res) {
  try {
    const { userId, careerId } = req.query;

    if (!isNonEmptyString(userId) || !isNonEmptyString(careerId)) {
      return res.status(400).json({
        success: false,
        message: "userId and careerId are required query parameters."
      });
    }

    const progressRef = db
      .collection("users")
      .doc(userId.trim())
      .collection("progress")
      .doc(careerId.trim());

    const snapshot = await progressRef.get();
    const completedSteps = snapshot.exists
      ? snapshot.data().completedSteps || []
      : [];

    return res.status(200).json({
      success: true,
      data: {
        userId: userId.trim(),
        careerId: careerId.trim(),
        started: snapshot.exists,
        completedSteps
      }
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch progress.",
      error: error.message
    });
  }
}

module.exports = { upsertProgress, getProgress };
