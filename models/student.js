const mongoose = require('mongoose')

var schema = mongoose.Schema(
    {
        name: String,
        age: Number,
        dept: String,
        course:String,
    }
)
//model1
var studmodel = mongoose.model("student", schema)
module.exports = studmodel