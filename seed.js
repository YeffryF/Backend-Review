const { db, User, Task } = require("./models");

async function seed() {
  await db.sync({ force: true }); // wipe + rebuild — only ever in a seed script

  const alex = await User.create({
    name: "Alex",
    email: "alex@example.com",
    password: "supersecret",
  });

  await Task.create({ title: "Write project proposal", priority: 3, status: "todo", UserId: alex.id });
  await Task.create({ title: "Review pull requests", priority: 2, status: "doing", UserId: alex.id });
  await Task.create({ title: "Water the plants", priority: 1, status: "done", UserId: alex.id });

  console.log("Seeded!");
  await db.close();
}

seed();