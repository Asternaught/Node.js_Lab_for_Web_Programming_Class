const dao = require("../db/dao");

function getAllProjects(req, res) {
  dao.findAllProjects(function (err, rows) {
    if (!err) {
      let data = { headers: ["Id", "Title", "Team", "Status"], projects: rows };
      res.render("projects", { data: data });
    } else {
      res.end("<Error processing your query!");
    }
  });
}

function getAllTeams(req, res) {
  dao.findAllTeams(function (err, rows) {
    if (!err) {
      let data = { teams: rows };
      res.render("allTeams", { data: data }); 
    } else {
      res.end("<Error processing your query!");
    }
  });
}

function getTeamById(req, res) {
  dao.findTeamMembers(req.params.id, function (err, rows) {
    if (!err) {
      let data = { headers: ["Id", "Name"], members: rows };
      res.render("team", { data: data });
    } else {
      res.end("<Error processing your query!");
    }
  }); 
}

module.exports = { getAllProjects, getAllTeams, getTeamById };