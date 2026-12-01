const { Router } = require("express");

const messageRouter = Router();

messageRouter.get("/", (req, res) => res.send("New Message"));

module.exports = messageRouter;