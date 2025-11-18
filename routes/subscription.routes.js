import {Router} from 'express';
import authorize from "../middlewares/auth.middleware.js";
import createSubscription, {getUserSubscriptions} from "../controllers/subscription.controller.js";
const subscriptionRoutes =  Router();

subscriptionRoutes.get("/", (req,res)=>{res.send({title:"GET all subscriptions"});});

subscriptionRoutes.get("/:id", (req,res)=>{res.send({title:"GET all subscriptions by id"});});

subscriptionRoutes.post("/", authorize,createSubscription);

subscriptionRoutes.put("/:id", (req,res)=>{res.send({title:"update  subscriptions by id"});});

subscriptionRoutes.delete("/:id", (req,res)=>{res.send({title:"delete  subscriptions by id "});});

subscriptionRoutes.get("/user/:id", authorize,getUserSubscriptions);

subscriptionRoutes.put("/:id/cancel", (req,res)=>{res.send({title:"cancel subscription "});});

subscriptionRoutes.get("renewals", (req,res)=>{res.send({title:"get upcoming  renewals "});});




export default subscriptionRoutes;