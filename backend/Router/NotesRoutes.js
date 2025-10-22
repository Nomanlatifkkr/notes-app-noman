const express=require('express');
const router=express.Router();
const NotesControler=require("../controller/NotesControles");
const { model } = require('mongoose');

router.get('/',NotesControler.GetNotes);
router.post('/',NotesControler.AddNewNote);
router.post('/:id',NotesControler.updateNotes);
router.delete("/:id",NotesControler.DelNote);

module.exports=router;

