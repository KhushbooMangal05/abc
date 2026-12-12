

const express = require('express');
const Router = express.Router();
const Home = require('../controllers/Home');
Router.get('/', Home);

module.exports = Router;