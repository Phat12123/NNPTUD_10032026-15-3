var express = require('express');
var router = express.Router();
let userModel = require('../schemas/users');

/* GET all users (non-deleted) */
router.get('/', async function(req, res, next) {
  let result = await userModel.find({
    isDeleted: false
  });
  res.send(result);
});

/* GET user by id */
router.get('/:id', async function(req, res, next) {
  try {
    let id = req.params.id;
    let result = await userModel.findOne({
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

/* CREATE user */
router.post('/', async function(req, res, next) {
  let newUser = new userModel({
    username: req.body.username,
    password: req.body.password,
    email: req.body.email,
    fullName: req.body.fullName,
    avatarUrl: req.body.avatarUrl,
    role: req.body.role,
    status: req.body.status,
    loginCount: req.body.loginCount
  });
  await newUser.save();
  res.send(newUser);
});

/* UPDATE user */
router.put('/:id', async function(req, res, next) {
  try {
    let id = req.params.id;
    let updatedItem = await userModel.findByIdAndUpdate(id, req.body, {
      new: true
    });
    res.send(updatedItem);
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

/* SOFT DELETE user */
router.delete('/:id', async function(req, res, next) {
  try {
    let id = req.params.id;
    let updatedItem = await userModel.findByIdAndUpdate(id, {
      isDeleted: true
    }, {
      new: true
    });
    res.send(updatedItem);
  } catch (error) {
    res.status(404).send({ message: error.message });
  }
});

/* ENABLE user (set status true) */
router.post('/enable', async function(req, res, next) {
  try {
    let { email, username } = req.body;
    let user = await userModel.findOne({
      email,
      username,
      isDeleted: false
    });
    if (!user) {
      return res.status(404).send({ message: 'User not found' });
    }
    user.status = true;
    await user.save();
    res.send(user);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

/* DISABLE user (set status false) */
router.post('/disable', async function(req, res, next) {
  try {
    let { email, username } = req.body;
    let user = await userModel.findOne({
      email,
      username,
      isDeleted: false
    });
    if (!user) {
      return res.status(404).send({ message: 'User not found' });
    }
    user.status = false;
    await user.save();
    res.send(user);
  } catch (error) {
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;
