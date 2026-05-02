import express from "express";
import cors from "cors";
import { listUsers, loginUser, signupUser, MockUser } from "./mockAuth.ts";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_, res) => res.json({ status: "ok" }));

app.get("/users", (_, res) => {
  res.json(listUsers());
});

app.post("/login", (req, res) => {
  const { id, role, password } = req.body as Partial<MockUser>;
  if (!id || !role || !password) {
    return res.status(400).json({ error: "id, role, and password are required" });
  }

  try {
    const user = loginUser(id, role, password);
    res.json(user);
  } catch (error: any) {
    res.status(401).json({ error: error.message });
  }
});

app.post("/signup", (req, res) => {
  const { id, name, role, password } = req.body as Partial<MockUser>;
  if (!id || !name || !role || !password) {
    return res.status(400).json({ error: "id, name, role, and password are required" });
  }

  try {
    const user = signupUser({ id, name, role, password });
    res.status(201).json(user);
  } catch (error: any) {
    res.status(409).json({ error: error.message });
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
