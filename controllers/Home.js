

const Home = async (req, res) => {
    const name  = req.body?.name ?? "Guest";
    res.send(`Welcome ${name}`);
}

module.exports = Home