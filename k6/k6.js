const createUser = (name, age = 18, role = "user") => {
  return {
    name: name,
    age: age,
    role: role,
  };
};

console.log(createUser("Dev"));
console.log(createUser("Dev", 20, "Admin"));
