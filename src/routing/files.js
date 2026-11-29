const express=require("express");
const router=express.Router()
const upload=require("../middleware/upload")
const {filespostMiddleware, getFileMiddleware}=require("../middleware/files")
const {postFile, getFiles, getFileID, downloadFile, updateFiles, deleteFiles}=require("../controller/file")
router.use(express.json()) ;

router.get("/", getFiles)
router.get("/:id",getFileMiddleware, getFileID)
router.post("/post", upload.single("file"), filespostMiddleware, postFile);
router.get("/:id/download", downloadFile);

router.patch("/:id", getFileMiddleware, updateFiles)
router.delete('/:id/delete', getFileMiddleware, deleteFiles);
module.exports = router