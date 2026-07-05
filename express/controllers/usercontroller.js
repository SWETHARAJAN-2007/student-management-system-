const { addUsers, getUsers } = require('../models/userModel');

const createUser = (req, res) => {
  const { name } = req.body;

  addUsers({ name });

  res.send("User Added Successfully");
};

const viewUsers = (req, res) => {
  const users = getUsers();

  res.json(users);
};

module.exports = { createUser, viewUsers };