import express from 'express';
// initialize app
const app = express();
const port = 3000;
//middleware
try {
    app.use(express.json());
app.listen(port, () => {
    console.log(`Listening on port 3000...`);
});
} catch (e) {
    console.log(e);
}
app.get('/lawrence', async (req, res) => {
    res.status(200).json({ message: 'Villalobos Lawrence' });
});