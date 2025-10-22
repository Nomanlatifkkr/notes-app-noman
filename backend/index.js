const express = require('express')
const app = express()
const port = 3000
const cors=require("cors");
const NotesRoutes=require('./Router/NotesRoutes');
const mongoose = require('mongoose');

app.use(express.json());
main().then(result=>{
    console.log("success Connect")
}).catch(err => console.log(err));

async function main() {
  await mongoose.connect('mongodb://127.0.0.1:27017/Notes');


}
app.use(cors());
app.use("/Api/notes",NotesRoutes);
app.get('/', (req, res) => res.send('Hello World!'))
app.listen(port, () => console.log(`Example app listening on port ${port}!`))
