const mongoose = require('mongoose')
mongoose.connect("mongodb+srv://arunjitht6369:arunjith@cluster0.7hznxmu.mongodb.net/exam?retryWrites=true&w=majority&appName=Cluster0")
    .then(() => console.log('Connected!'))
    .catch((err) => console.log(err))