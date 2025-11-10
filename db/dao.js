const mysql = require("mysql");

var pool = mysql.createPool({
  connectionLimit: 100,
  host: "sql8.freesqldatabase.com",
  user: "sql8806817",
  password: "WteE5vQehm",
  database: "sql8806817",
  debug: false,
});

function queryDatabase(query, callback) {
  pool.getConnection((err, connection) => {
    if (err) {
      return callback(err, null);
    } else if (connection) {
      connection.query(query, (err, rows, fields) => {
        connection.release();
        if (err) {
          return callback(true, err);
        }
        return callback(null, rows);
      });
    } else {
      return callback(true, "No Connection");
    }
  });
}

function findAllProjects(callback) {
  const selectProjects = "SELECT * FROM Projects; ";
  queryDatabase(selectProjects, (err, rows) => {
    if (!err) {
      callback(null, rows);
    } else {
      console.log(err);
      throw err;
    }
  });
}

function findAllTeams(callback) {
  const selectTeams = "SELECT * FROM Teams; ";
  queryDatabase(selectTeams, (err, rows) => {
    if (!err) {
      callback(null, rows);
    } else {
      console.log(err);
      throw err;
    }
  });
}

function findTeamMembers(teamId, callback) {
  const selectTeamMembers = `SELECT * FROM Students WHERE Team = ${teamId};`;
  queryDatabase(selectTeamMembers, (err, rows) => {
    if (!err) {
      callback(null, rows);
    } else {
      console.log(err);
      throw err;
    }
  });
}

module.exports = {
  findAllProjects,
  findAllTeams,
  findTeamMembers,
};
