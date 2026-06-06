const express = require("express");
const cors = require("cors");
const pool = require("./database/db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("GreenPulse API Running");
});

app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Database Error");
  }
});
app.post("/api/carbon", async (req, res) => {
  try {
    const {
      month,
      electricity,
      diesel,
      petrol,
      water,
      waste,
      totalCO2,
      carbonScore,
      status,
    } = req.body;

    const result = await pool.query(
      `INSERT INTO carbon_records
      (month, electricity, diesel, petrol, water, waste, total_co2, carbon_score, status)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)
      RETURNING *`,
      [
        month,
        electricity,
        diesel,
        petrol,
        water,
        waste,
        totalCO2,
        carbonScore,
        status,
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error saving data");
  }
});
app.get("/api/carbon", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM carbon_records ORDER BY id DESC"
    );

    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching data");
  }
});
const bcrypt = require("bcrypt");
app.post("/api/login", async (req, res) => {
   try {
    const { email, password } = req.body;

    const user = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (user.rows.length === 0) {
      return res.status(401).json({
        message: "Invalid Email",
      });
    }

    const validPassword = await bcrypt.compare(
      password,
      user.rows[0].password
    );

    if (!validPassword) {
      return res.status(401).json({
        message: "Invalid Password",
      });
    }

    res.json({
      message: "Login Successful",
      user: {
        id: user.rows[0].id,
        company_name: user.rows[0].company_name,
        email: user.rows[0].email,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).send("Login Failed");
  }
});
app.post("/api/company", async (req, res) => {
  try {
    const {
      companyName,
      industryType,
      location,
      employees,
    } = req.body;

    const result = await pool.query(
      `INSERT INTO company_details
      (company_name, industry_type, location, employees)
      VALUES ($1, $2, $3, $4)
      RETURNING *`,
      [
        companyName,
        industryType,
        location,
        employees,
      ]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send(
      "Error saving company details"
    );
  }
});
app.post("/api/register", async (req, res) => {
  try {
    const { companyName, email, password } = req.body;

    // 🔍 CHECK DUPLICATE EMAIL
    const existingUser = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({
        message: "Email already registered",
      });
    }

    // 🔐 HASH PASSWORD
    const hashedPassword = await bcrypt.hash(password, 10);

    // 💾 INSERT USER
    const result = await pool.query(
      `INSERT INTO users (company_name, email, password)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [companyName, email, hashedPassword]
    );

    res.status(201).json({
      message: "User registered successfully",
      user: {
        id: result.rows[0].id,
        company_name: result.rows[0].company_name,
        email: result.rows[0].email,
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Registration failed",
    });
  }
});
app.listen(5000, () => {
  console.log("Server running on port 5000");
});