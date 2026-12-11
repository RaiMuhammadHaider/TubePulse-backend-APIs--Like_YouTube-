import { Router } from "express";
import { verifyJwt } from "../middlewares/auth.middleware.js";
import {createPlayList , deletePlayList , updatePlayList , addVideoToPlayList , getPlayListById , getUserPlayList , removeVideoFromPlayList} from "../controllers/playlist.controller.js"
const router = Router()
router.use(verifyJwt);

router.route("/")
    .post(createPlayList);

router.route("/:playlistId")
    .get(getPlayListById)
    .patch(updatePlayList)
    .delete(deletePlayList);

router.route("/add/:videoId/:playlistId")
    .post(addVideoToPlayList)
    .delete(removeVideoFromPlayList);

router.route("/user/:userId")
    .get(getUserPlayList);

export default router;
