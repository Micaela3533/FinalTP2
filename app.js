import express from "express";
import corredoresRouter from "./router/router.js";
import CorredoresController from "./controller/Controller.js";
import UseCasesFactory from "./factories/UseCasesFactory.js";

const app = express();
app.use(express.json());

const factory = new UseCasesFactory();
const controller = new CorredoresController(factory);

app.use("/corredores", corredoresRouter(controller));

export default app;
