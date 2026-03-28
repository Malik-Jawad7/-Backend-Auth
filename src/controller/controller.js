const newschema = require("../model/models");
const jwt = require("jsonwebtoken");

async function controller(req, res) {
    const { username, email, password } = req.body;

    const user = await newschema.create({
      username,
      email,
      password,
    });
    const token = jwt.sign(
      {
        id: user._id,
      },
      "76898eef3c5f365b3a7971795a29ab4fcc3a5616240c6bb79d8515c2a195e898",
    );
    res.status(201).json({
      message: "LAD LA",
      user,
      token,
    });
  
    res.status(500).json({ error: error.message });
}


module.exports = { controller };
