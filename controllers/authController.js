const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { get } = require("express/lib/response");

//Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });
};

// @desc Register a new user
// @route POST /api/auth/signup
// const signup = async (req, res) => {
//   try {
//     const { email, password } = req.body;

//Validate user input
// if (!email || !password) {
//   return res.status(400).json({
//     success: false,
//     message: "Please enter an email and password",
//   });
// }

//Check if user already exists
// const userExists = await User.findOne({ email });

// if (userExists) {
//   return res.status(400).json({
//     success: false,
//     message: "User already exists",
//   });
// }

//Create user
//     const user = await User.create({
//       email,
//       password,
//     });

//     if (user) {
//       res.status(201).json({
//         success: true,
//         data: {
//           _id: user._id,
//           email: user.email,
//           token: generateToken(user._id),
//         },
//       });
//     } else {
//       res.status(400).json({
//         success: false,
//         message: "Invalid user data",
//       });
//     }
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: error.message,
//     });
//   }
// };

// @desc Auth user & get token
// @route POST /api/auth/login
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    //Validate user input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Please enter an email and password",
      });
    }

    //check for user
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }

    // check if password matches
    const isMatch = await user.matchPassword(password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid credentials",
      });
    }
    res.status(200).json({
      success: true,
      data: {
        _id: user._id,
        email: user.email,
        token: generateToken(user._id),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = { loginUser };
