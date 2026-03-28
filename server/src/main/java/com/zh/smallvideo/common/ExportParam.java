package com.zh.smallvideo.common;

import com.zh.smallvideo.entity.ActorParam;
import com.zh.smallvideo.entity.StageParam;
import com.zh.smallvideo.entity.VideoParam;

import java.util.List;

public class ExportParam {

    private String fileName;

    private SearchParam param;

    private VideoParam video;

    private ActorParam actor;

    private StageParam stage;


    public String getFileName() {
        return fileName;
    }

    public void setFileName(String fileName) {
        this.fileName = fileName;
    }

    public SearchParam getParam() {
        return param;
    }

    public void setParam(SearchParam param) {
        this.param = param;
    }

    public VideoParam getVideo() {
        return video;
    }

    public void setVideo(VideoParam video) {
        this.video = video;
    }

    public ActorParam getActor() {
        return actor;
    }

    public void setActor(ActorParam actor) {
        this.actor = actor;
    }

    public StageParam getStage() {
        return stage;
    }

    public void setStage(StageParam stage) {
        this.stage = stage;
    }
}
