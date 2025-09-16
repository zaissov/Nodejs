// homeController.js
exports.home = (req, res) => {
  res.render("home", { title: "Home" });
};