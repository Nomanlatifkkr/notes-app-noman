const Notes=require("../model/NotesModel");

const GetNotes=async(req,res)=>{
    try{
     const notes= await Notes.find();
    return res.json({Notes:notes});
    }catch(error){
      return res.json({error:error});
    }
}
const AddNewNote=async(req,res)=>{
    try {
        const {title ,content}=req.body;
        if(!title){
            return res.json({error:"title needs"});
        }
        const newNotes=await Notes.create({title,content});
        return res.json({success:"create",note:newNotes});
    } catch (error) {
        return res.json({error:"fail"});
    }
}
const DelNote=async(req,res)=>{
   try{
    const {id}=req.params;
   const note=await Notes.findByIdAndDelete(id);
   return res.json({success:"del success"});
   }catch(error){
    return res.json({error:"notdel success"});
   }
}
const updateNotes=async(req,res)=>{
    try {
        const id=req.params;
        const {title,content}=req.body;
        if(!title){
        return res.json({error:"need title"})
        }
        await Notes.findByIdAndUpdate(id,{title,content},{new:true});
        return res.json({success:"Update is Success"});
    } catch (error) {
         return res.json({error:"fail to update"});
    }
}

module.exports = {AddNewNote,updateNotes,DelNote,GetNotes}