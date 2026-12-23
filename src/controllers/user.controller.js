const {
  getAllUsers: getUsers,
  createUser: createNewUser,
  deleteUserById,
  getUserById: getUser,
} = require("../services/user.service");

async function getAllUsers(req, res, next) {
  try {
    const users = await getUsers();
    return res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    next(error);
  }
}

async function getUserById(req, res, next) {
  try {
    const userId = Number(req.params?.id);

    if (!Number.isInteger(userId) || userId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Id must be a positive integer",
      });
    }

    const requestedUser = await getUser(userId);

    return res.status(200).json({
      success: true,
      data: requestedUser,
    });
  } catch (error) {
    next(error);
  }
}
async function createUser(req, res, next) {
  try {
    const { name, email, password } = req.body ?? {};

    if (
      typeof name !== "string" ||
      !name.trim() ||
      typeof email !== "string" ||
      !email.trim() ||
      typeof password !== "string" ||
      !password.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Name-Email-Password must be valid strings.",
      });
    }

    const userData = {
      userName: name.trim(),
      useEmail: email.trim(),
      password: password.trim(),
    };

    const createdUser = await createNewUser(userData);

    return res.status(201).json({
      success: true,
      data: createdUser,
    });
  } catch (error) {
    next(error);
  }
}
async function updateUser(req, res, next) {
  return res
    .status(200)
    .json({ message: "This is update users controller function." });
}
async function deleteUser(req, res, next) {
  try {
    const userId = Number(req.params?.id);

    if (!Number.isSafeInteger(userId) || userId <= 0) {
      return res.status(400).json({
        success: false,
        message: "Id must be a non negative integer",
      });
    }

    await deleteUserById(userId);

    // const deleteResponse = await deleteUserById(userId);

    // if (deleteResponse?.success !== true) {
    //   return res.status(500).json({
    //     success: true,
    //     message: "Something went wrong!",
    //   });
    // }

    return res.status(200).json({
      success: true,
      message: "User Deleted Successfully",
    });
  } catch (error) {
    console.log(error);
    next(error);
  }
  // return res
  //   .status(200)
  //   .json({ message: "This is delete users controller function." });
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
