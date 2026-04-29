export const dashboard = async (req, res) => {
  res.json({
    message: "Move to the Dashboard",
    user: {
      id: req.user.userid,
      username: req.user.username,
      role: req.user.role,
    },
  });
};
