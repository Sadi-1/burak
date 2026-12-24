import express from "express";
import path from "path";
import router from "./router";
import routerAdmin from "./routerAdmin";

// 1-ENTRANCE
const app = express();
console.log("__dirname:", __dirname);
app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

/** 2-SESSIONS **/

/** 3-VIEW **/
app.set("view", path.join(__dirname, "view"));
app.set("view engine", "ejs");

/** 4-ROUTER **/
// BSSR: EJS
app.use("/admin", routerAdmin);
app.use("/", router); // REACT

export default app;
