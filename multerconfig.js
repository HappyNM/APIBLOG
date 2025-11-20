// multer handles file uploads
// decides on destination/name/filetype

import multer from 'multer';
// var to hold destination, name storage
const storage= multer.diskStorage({
    //where to store files
    destination: (req,file,cb)=>{cb(null, "uploads/")},
    //how to name files
    filename: (req,file,cb)=>{cb(null, Date.now()+ "-"+file.originalname)}
})

//create a multer helper for export
const upload= multer({storage: storage,
    fileFilter: function(req, file, cb) {
    checkFileType(file, cb);}
});
//check file type
// Check file type
function checkFileType(file, cb){
    //allowed extensions
    const filetypes= /jpeg|jpg|png|gif/;
    //check extension
    const extname= filetypes.test(file.originalname.toLowerCase().split('.').pop());
    //check mimetype
    const mimetype= filetypes.test(file.mimetype);
    if(mimetype && extname){
        return cb(null, true);
    } else {
        cb("Error: Images Only!");
    }
}
export default upload;