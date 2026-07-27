const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({ message: "Employees API พร้อมใช้งาน" });
});

let employees = [
  {
    id: 1,
    name: "กอเอ๋ย กอไก่",
    department: "Front-End Developer",
    employeeCode: 123456,
  },
  {
    id: 2,
    name: "ขอไข ในเล้า",
    department: "Back-End Developer",
    employeeCode: 987654,
  },
];

let nextId = 3;

// 1. GET: ดึงรายการพนักงานทั้งหมด
app.get("/api/v1/employees", (req, res) => {
  res.status(200).json({ message: "สำเร็จ", data: employees });
});

// 2. GET: ดึงข้อมูลพนักงานรายบุคคลตาม id
app.get("/api/v1/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const employee = employees.find((s) => s.id === id);

  if (!employee) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "ไม่พบข้อมูลพนักงาน" },
    });
  }

  res.status(200).json({ message: "สำเร็จ", data: employee });
});

// 3. POST: เพิ่มข้อมูลพนักงานใหม่
app.post("/api/v1/employees", (req, res) => {
  const { name, department, employeeCode } = req.body;

  if (!name || !department || !employeeCode) {
    return res.status(400).json({
      message: "กรุณาระบุ name, department และ employeeCode ให้ครบถ้วน",
    });
  }

  const duplicated = employees.find((s) => s.employeeCode === employeeCode);
  if (duplicated) {
    return res.status(409).json({
      error: {
        code: "DUPLICATE_EMPLOYEECODE",
        message: "ไอดีพนักงานนี้มีอยู่ในระบบแล้ว",
      },
    });
  }

  const newEemployee = { id: nextId++, name, department, employeeCode };
  employees.push(newEemployee);

  res.status(201).json({ message: "เพิ่มข้อมูลสำเร็จ", data: newEemployee });
});

// 4. PUT: แก้ไขข้อมูลพนักงานทั้งระเบียน
app.put("/api/v1/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const { name, department, employeeCode } = req.body;
  const employee = employees.find((s) => s.id === id);

  if (!employee) {
    return res.status(404).json({ message: "ไม่พบข้อมูลพนักงาน" });
  }

  if (!name || !department || !employeeCode) {
    return res.status(400).json({
      message: "กรุณาระบุ name, department และ employeeCode ให้ครบถ้วน",
    });
  }

  employee.name = name;
  employee.department = department;
  employee.employeeCode = employeeCode;

  res.status(200).json({ message: "แก้ไขข้อมูลสำเร็จ", data: employee });
});

// 5. DELETE: ลบข้อมูลพนักงาน
app.delete("/api/v1/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = employees.findIndex((s) => s.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "ไม่พบข้อมูลพนักงาน" });
  }

  employees.splice(index, 1);

  res.status(200).json({ message: "ลบข้อมูลสำเร็จ" });
});

// 6. PATCH: แก้ไขข้อมูลพนักงาน
app.patch("/api/v1/employees/:id", (req, res) => {
  const id = Number(req.params.id);
  const employee = employees.find((s) => s.id === id);

  if (!employee) {
    return res.status(404).json({
      error: { code: "NOT_FOUND", message: "ไม่พบข้อมูลพนักงาน" },
    });
  }

  // อัปเดตเฉพาะฟิลด์ที่ส่งมา ฟิลด์อื่นคงค่าเดิมไว้
  const { name, department, employeeCode } = req.body;
  if (name !== undefined) employee.name = name;
  if (department !== undefined) employee.department = department;
  if (employeeCode !== undefined) employee.employeeCode = employeeCode;

  res.status(200).json({ message: "แก้ไขข้อมูลสำเร็จ", data: employee });
});

app.listen(PORT, () => {
  console.log(`Server กำลังทำงานที่ http://localhost:${PORT}`);
});
