

const Login = async(req,res)=>{
    const name = req.body.name ?? "Guest";
    res.send(`${name}, Login SuccessFully`);
}

module.exports = Login;