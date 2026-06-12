const User =
require(
  "../models/User"
);

const bcrypt =
require(
  "bcryptjs"
);

exports.register =
async (
  req,
  res
) => {
  try {
    const {
      name,
      email,
      password,
    } = req.body;

    const hash =
      await bcrypt.hash(
        password,
        10
      );

    const user =
      await User.create({
        name,

        email,

        password:
          hash,
      });

    res.json(
      user
    );
  } catch (
    err
  ) {
    res
      .status(
        500
      )
      .json(
        err
      );
  }
};