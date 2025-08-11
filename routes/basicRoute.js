const express = require("express");
const Employee = require("../Models/employeemodel"); // import mongoose model
const router = express.Router();

router.use(express.json());
router.use(express.urlencoded({ extended: true }));

function studentRouter(nav) {

  // Home page - fetch from MongoDB
  router.get('/', async (req, res) => {
    try {
      const data = await Employee.find();
      res.render("home", { title: 'EJS', data, nav });
    } catch (err) {
      console.error("Error fetching employees:", err);
      res.status(500).send("Error fetching employees");
    }
  });

  // Add form
  router.get('/form', (req, res) => {
    res.render("addemployee", { title: 'form', nav, emp: null });
  });

  // Add new employee
  router.post('/add', async (req, res) => {
    try {
      await Employee.create({
        name: req.body.name,
        designation: req.body.designation,
        location: req.body.location,
        salary: parseFloat(req.body.salary)
      });
      res.redirect("/basic");
    } catch (err) {
      console.error("Error adding employee:", err);
      res.status(500).send("Error adding employee");
    }
  });

  // Edit form
  router.get('/edit/:id', async (req, res) => {
    try {
      const emp = await Employee.findById(req.params.id);
      res.render("addemployee", { title: 'Edit Form', nav, emp });
    } catch (err) {
      console.error("Error loading edit form:", err);
      res.status(500).send("Error loading edit form");
    }
  });

  // Update employee
  router.post('/update/:id', async (req, res) => {
    try {
      await Employee.findByIdAndUpdate(req.params.id, {
        name: req.body.name,
        designation: req.body.designation,
        location: req.body.location,
        salary: parseFloat(req.body.salary)
      });
      res.redirect("/basic");
    } catch (err) {
      console.error("Error updating employee:", err);
      res.status(500).send("Error updating employee");
    }
  });

  // Delete employee
  router.get('/delete/:id', async (req, res) => {
    try {
      await Employee.findByIdAndDelete(req.params.id);
      res.redirect("/basic");
    } catch (err) {
      console.error("Error deleting employee:", err);
      res.status(500).send("Error deleting employee");
    }
  });

  return router;
}

module.exports = studentRouter;