const mongoose =require("mongoose");
const notesschema=new mongoose.Schema({
    title:{type:String,Reuired:true},
    content:{type:String}

});
module.exports = mongoose.model('Notes',notesschema);
