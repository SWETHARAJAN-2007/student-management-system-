const users=["Jega","Swetha"];
const addUsers = (user) => {
  users.push(user);
};

const getUsers = () => {
  return users;
};

module.exports = { addUsers, getUsers };