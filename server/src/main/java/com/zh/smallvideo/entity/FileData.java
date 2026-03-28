package com.zh.smallvideo.entity;

public class FileData {

    private String id;

    private String name;

    private String path;

    private String relateId;

    private int deleteFlag;


    public FileData() {
    }

    public FileData(String id, String name, String path, String relateId) {
        this.id = id;
        this.name = name;
        this.path = path;
        this.relateId = relateId;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getPath() {
        return path;
    }

    public void setPath(String path) {
        this.path = path;
    }

    public String getRelateId() {
        return relateId;
    }

    public void setRelateId(String relateId) {
        this.relateId = relateId;
    }

    public int getDeleteFlag() {
        return deleteFlag;
    }

    public void setDeleteFlag(int deleteFlag) {
        this.deleteFlag = deleteFlag;
    }
}
