import express from "express";
import { TestA } from "./modeloA/TestA.js";
const app = express();
const PORT = 3000;
app.use(express.static("public"));
// Endpoint API para obtener resultados de TestA
app.get("/api/testA", (req, res) => {
    res.json({ resultado: TestA.ejecutar() });
});
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:3000`); //${PORT}
});
//# sourceMappingURL=index.js.map