const testUserController = (req, res) => {
  try {
    return res.status(200).send({
      success: true,
      message: "test User Data API",
    });
  } catch (error) {
    console.log("Error in test API: ", error);
  }
};

module.exports = { testUserController };
