import express from "express";
import router from "./router";
const routerAdmin = express.Router();

import restaurantController from "./controller/restaurant.controller";

// Restaurant
routerAdmin
  .get("/", restaurantController.goHome)
  .get("/login", restaurantController.getLogin)
  .post("/login", restaurantController.processLogin);
routerAdmin
  .get("/signup", restaurantController.getSignup)
  .post("/signup", restaurantController.processSignup)
  .get("/check-me", restaurantController.checkAuthSession)
  .get("/logout", restaurantController.logout);
// Product
// User

export default routerAdmin;
