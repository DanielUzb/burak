import express from "express";
import path from "path";
import router from "./router";
import routerAdmin from "./router-admin";
import morgan from "morgan"
import { MORGAN_FORMAT } from "./libs/config";

/** 1-ENTRANCE **/
const app = express();

app.use(express.static(path.join(__dirname, "public")));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(morgan(MORGAN_FORMAT));

/** 2-SESSIONS **/

/** 3-VIEWS **/
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use((req, res, next) => {
  console.log("Keldi:", req.method, req.url);
  next();
});

/** 4-ROUTERS **/
//BSSR: Backend Server Side Rendering: EJS
//  Backend da Frontendni qurib olish
app.use('/admin', routerAdmin)
app.use('/', router) // Single Page Application: 
// REACT loyihamizga REST API sifatida ishlatamiz
export default app; 