const express = require('express');
const SchoolInfo = require('../models/SchoolInfo');
const router = express.Router();

router.get('/school', async (req, res, next) => {
  try {
    const school = await SchoolInfo.findOne();
    if (!school) {
      return res.status(404).json({ message: 'School information not found' });
    }
    res.json(school);
  } catch (error) {
    next(error);
  }
});

router.post('/school', async (req, res, next) => {
  try {
    const existing = await SchoolInfo.findOne();
    if (existing) {
      Object.assign(existing, req.body);
      await existing.save();
      return res.json(existing);
    }
    const school = new SchoolInfo(req.body);
    await school.save();
    res.status(201).json(school);
  } catch (error) {
    next(error);
  }
});

module.exports = router;

