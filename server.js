
const express = require('express')

const app = express();

const routes = require('./routes/routes.js')

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/api',routes);

app.listen(3000,()=>{
    console.log("Server running.......");
})