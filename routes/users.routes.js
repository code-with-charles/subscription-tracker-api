import {Router} from "express";
import {getUserById, getUsers} from "../controllers/user.controller.js";
import authorize from "../middlewares/auth.middleware.js";
const usersRoutes = Router();

usersRoutes.get("/",getUsers);

usersRoutes.get("/:id",authorize,getUserById);

usersRoutes.post("/",(req, res)=>{res.send({title:"create new user"});});

usersRoutes.put("/:id",(req, res)=>{res.send({title:"update a user by id"});});

usersRoutes.delete("/:id",(req, res)=>{res.send({title:"delete all users"});});

export default usersRoutes;