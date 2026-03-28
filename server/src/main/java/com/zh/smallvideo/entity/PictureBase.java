package com.zh.smallvideo.entity;

public class PictureBase {

    private String picName;

    private int count;

    private String productPerson;

    private String productGroup;

    private String publishTime;

    private int status;

    public int getCount() {
        return count;
    }

    public void setCount(int count) {
        this.count = count;
    }

    public String getProductPerson() {
        return productPerson;
    }

    public void setProductPerson(String productPerson) {
        this.productPerson = productPerson;
    }

    public String getPublishTime() {
        return publishTime;
    }

    public void setPublishTime(String publishTime) {
        this.publishTime = publishTime;
    }

    public int getStatus() {
        return status;
    }

    public void setStatus(int status) {
        this.status = status;
    }

    public String getPicName() {
        return picName;
    }

    public void setPicName(String picName) {
        this.picName = picName;
    }

    public String getProductGroup() {
        return productGroup;
    }

    public void setProductGroup(String productGroup) {
        this.productGroup = productGroup;
    }
}
