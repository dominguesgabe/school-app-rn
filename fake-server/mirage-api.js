import cors from "cors";
import express from "express";
import { Low } from "lowdb";
import { JSONFile } from "lowdb/node";

const app = express();
app.use(cors());
app.use(express.json());

const adapter = new JSONFile("db.json");
const db = new Low(adapter, { schools: [], classes: [] });

await db.read();
if (!db.data.schools.length) {
  db.data.schools = [
    {
      id: 1,
      name: "Escola Estadual Monte Azul",
      address: "Rua das Flores, 123",
    },
    { id: 2, name: "Colégio São Gabriel", address: "Av. Brasil, 500" },
  ];
  db.data.classes = [
    { id: 1, name: "1º Ano A", shift: "Manhã", year: 2025, schoolId: 1 },
    { id: 2, name: "2º Ano B", shift: "Tarde", year: 2025, schoolId: 2 },
  ];
  await db.write();
}

const nextId = (collection) =>
  db.data[collection].length
    ? Math.max(...db.data[collection].map((i) => i.id)) + 1
    : 1;

app.get("/api/schools", async (req, res) => {
  const q = req.query.q?.toLowerCase();
  let schools = db.data.schools;

  if (q) {
    schools = schools.filter((s) => s.name.toLowerCase().includes(q));
  }

  const schoolsWithClasses = schools.map((s) => {
    const classes = db.data.classes
      .filter((c) => c.schoolId === s.id)
      .map(({ id, name, shift, year }) => ({ id, name, shift, year }));
    return {
      ...s,
      classCount: classes.length,
      classes,
    };
  });

  res.json(schoolsWithClasses);
});

app.post("/api/schools", async (req, res) => {
  const { name, address } = req.body;
  if (!name || !address)
    return res
      .status(400)
      .json({ error: "Campos obrigatórios: name, address" });

  const newSchool = {
    id: nextId("schools"),
    name,
    address,
    classCount: 0,
  };

  db.data.schools.push(newSchool);
  await db.write();

  res.status(201).json({
    newSchool,
  });
});

app.get("/api/schools/:id", async (req, res) => {
  const id = Number(req.params.id);
  const school = db.data.schools.find((s) => s.id === id);
  if (!school) return res.status(404).json({ error: "Escola não encontrada" });

  const classes = db.data.classes
    .filter((c) => c.schoolId === id)
    .map(({ id, name, shift, year }) => ({ id, name, shift, year }));

  res.json({
    ...school,
    classCount: classes.length,
    classes,
  });
});

app.patch("/api/schools/:id", async (req, res) => {
  const id = Number(req.params.id);
  const school = db.data.schools.find((s) => s.id === id);

  if (!school) {
    return res.status(404).json({ error: "Escola não encontrada" });
  }

  Object.assign(school, req.body);
  await db.write();

  res.json(school);
});

app.delete("/api/schools/:id", async (req, res) => {
  const id = Number(req.params.id);
  db.data.schools = db.data.schools.filter((c) => c.id !== id);
  await db.write();
  res.status(204).end();
});

app.get("/api/classes", async (req, res) => {
  const { schoolId, q } = req.query;
  let classes = db.data.classes;

  if (schoolId) {
    classes = classes.filter((c) => c.schoolId === Number(schoolId));
  }

  if (q) {
    classes = classes.filter((c) =>
      c.name.toLowerCase().includes(q.toLowerCase())
    );
  }

  const withSchool = classes.map((c) => ({
    ...c,
    school: db.data.schools.find((s) => s.id === c.schoolId) || null,
  }));

  res.json(withSchool);
});

app.get("/api/classes/:id", async (req, res) => {
  const id = Number(req.params.id);
  const classItem = db.data.classes.find((c) => c.id === id);
  if (!classItem)
    return res.status(404).json({ error: "Turma não encontrada" });

  const school = db.data.schools.find((s) => s.id === classItem.schoolId);
  res.json({
    ...classItem,
    school: school || null,
  });
});

app.post("/api/classes", async (req, res) => {
  const { name, shift, year, schoolId } = req.body;
  if (!name || !shift || !year || !schoolId)
    return res
      .status(400)
      .json({ error: "Campos obrigatórios: name, shift, year, schoolId" });

  const newClass = {
    id: nextId("classes"),
    name,
    shift,
    year,
    schoolId: Number(schoolId),
  };

  db.data.classes.push(newClass);
  await db.write();

  const school = db.data.schools.find((s) => s.id === newClass.schoolId);
  res.status(201).json({
    ...newClass,
    school: school || null,
  });
});

app.patch("/api/classes/:id", async (req, res) => {
  const id = Number(req.params.id);
  const classItem = db.data.classes.find((c) => c.id === id);
  if (!classItem)
    return res.status(404).json({ error: "Turma não encontrada" });

  Object.assign(classItem, req.body);
  await db.write();

  const school = db.data.schools.find((s) => s.id === classItem.schoolId);
  res.json({
    ...classItem,
    school: school || null,
  });
});

app.delete("/api/classes/:id", async (req, res) => {
  const id = Number(req.params.id);
  db.data.classes = db.data.classes.filter((c) => c.id !== id);
  await db.write();
  res.status(204).end();
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`App running on port ${PORT}`);
});
