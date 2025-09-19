const express = require("express")
var cors = require('cors')


require("./connection")
var studmdl = require("./models/student")

//initialize
const app = express()

//midlware
app.use(express.json())

//cores middleware
app.use(cors())

//api create
app.get('/', (req, res) => {
    res.send('yyygy')
})

app.get('/sample', (req, res) => {
    res.send('sample api here')
})


// add api
app.post("/add", async (req, res) => {
    try {
        await studmdl(req.body).save()
        res.send("data,added")
    } catch (error) {
        console.log(error)
    }
})

//view api

app.get("/view", async (req, res) => {
    try {
        var data = await studmdl.find()
        res.send(data)
    } catch (error) {
        console.log(error)
    }
})
//delete(findbyid and delete)
app.delete("/delete/:id", async (req, res) => {
    try {
        await studmdl.findByIdAndDelete(req.params.id)
        res.send("data deleted")
    } catch (error) {
        console.log(error)
    }
})


//update(findbyid and update)
app.put("/update/:id", async (req, res) => {
    try {
        await studmdl.findByIdAndUpdate(req.params.id, req.body)
        res.send("data updates", req.body)
    } catch (error) {
        console.log(error)
    }
})

//port setting
app.listen(3005, () => {
    console.log("port is runnimg at 3005")
})


