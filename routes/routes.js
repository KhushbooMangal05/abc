

const express = require('express');
const Router = express.Router();
const Home = require('../controllers/Home');
const Login = require('../controllers/Login');
const Dashboard = require('../controllers/Dashboard')
Router.get('/', Home);
Router.get('/login', Login);
Router.get('/dashboard', Dashboard)
module.exports = Router;