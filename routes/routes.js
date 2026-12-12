

const express = require('express');
const Router = express.Router();
const Home = require('../controllers/Home');
const Login = require('../controllers/Login')
Router.get('/', Home);
Router.get('/login', Login);
module.exports = Router;