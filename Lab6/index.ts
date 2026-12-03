// Lab 6 reports the database connection and loads the todos routes
import mongoose from "mongoose";
import TodoRoutes from "./Todos/routes";
export default function Lab6(app) {
  app.get("/lab6/status", (req, res) => {
    res.json({
      mongo: mongoose.connection.readyState === 1,
      database: mongoose.connection.name,
      note: process.env.DATABASE_CONNECTION_STRING
        ? "DATABASE_CONNECTION_STRING is set."
        : "DATABASE_CONNECTION_STRING is not set.",
    });
  });
  TodoRoutes(app);
}
