const { Router } = require("express");
const { getUsersV1, getUsersV2 } = require("../controllers/user.controller");

const userRoute = Router();


userRoute.get("/v1", getUsersV1);
userRoute.get("/v2", getUsersV2);



module.exports = userRoute;