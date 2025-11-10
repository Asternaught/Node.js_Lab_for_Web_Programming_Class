const express = require("express");
const projectsService = require("./services/projects");
const accountsService = require("./services/accounts");
const router = express.Router();

//Routes for browsing or searching projects and teams
router.get("/projects", projectsService.getAllProjects);

router.get("/teams", projectsService.getAllTeams);

router.get("/team", projectsService.getTeamById);
// add more services here

//Routes for register, login, and managining users
router.get("/login", accountsService.dummyLogin);
module.exports = router;
