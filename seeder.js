const mongoose = require("mongoose");
const dotenv = require("dotenv");
const User = require("./models/User");
const connectDB = require("./config/database");

//Load environment variables
dotenv.config();

//Connect to database
connectDB();

const importData = async () => {
  try {
    //Delete existing users
    await User.deleteMany();

    const adminUser = await User.create({
      email: "admin@example.com",
      password: "password123",
    });
    console.log("Admin user created");

    process.exit();
  } catch (error) {
    console.error("Error seeding users:", error);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await User.deleteMany();
    console.log("All users deleted");
    process.exit();
  } catch (error) {
    console.error("Error destroying data:", error);
    process.exit(1);
  }
};

//Check command line arguments
if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
