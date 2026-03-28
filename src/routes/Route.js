const express = require("express");
const { controller } = require("../controller/controller");

const router = express.Router();

router.post('/router', controller); 

module.exports = router;