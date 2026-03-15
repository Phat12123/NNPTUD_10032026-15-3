var express = require('express');
var router = express.Router();
let roleModel = require('../schemas/roles');
let userModel = require('../schemas/users');

/* GET all roles */
router.get('/', async function (req, res, next) {
  let result = await roleModel.find({
    isDeleted: false
  });
  res.send(result);
});

/* GET role by id */
router.get('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await roleModel.findOne({
      isDeleted: false,
      _id: id
    });
    if (result) {
      res.send(result);
    } else {
      res.status(404).send({ message: "ID NOT FOUND" });
    }
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

/* GET users by role id */
router.get('/:id/users', async function (req, res, next) {
  try {
    let roleId = req.params.id;
    // Ensure role exists (and not deleted)
    let role = await roleModel.findOne({ _id: roleId, isDeleted: false });
    if (!role) {
      return res.status(404).send({ message: 'Role not found' });
    }

    let users = await userModel.find({
      role: roleId,
      isDeleted: false
    });
    res.send(users);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

/* CREATE role */
router.post('/', async function (req, res, next) {
  let newRole = new roleModel({
    name: req.body.name,
    description: req.body.description
  });
  await newRole.save();
  res.send(newRole);
});

/* UPDATE role */
router.put('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let updatedItem = await roleModel.findByIdAndUpdate(id, req.body, {
      new: true
    });
    res.send(updatedItem);
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

/* SOFT DELETE role */
router.delete('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let updatedItem = await roleModel.findByIdAndUpdate(id, {
      isDeleted: true
    }, {
      new: true
    });
    res.send(updatedItem);
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

module.exports = router;
