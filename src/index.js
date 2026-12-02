import dotenv from "dotenv";
import app from "./app.js";

// Cargar las variables del archivo .env
dotenv.config();

const PORT = process.env.PORT || 3000;

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});