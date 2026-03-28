package com.zh.smallvideo.entity;

public class VideoParam {


    private String productGroup;

    private String productPerson;

    private String applyStart;

    private String applyEnd;

    private String publishStart;

    private String publishEnd;

    private String customerId;

    private String actComment;

    private String status;

    public String getProductGroup() {
        return productGroup;
    }

    public void setProductGroup(String productGroup) {
        this.productGroup = productGroup;
    }

    public String getProductPerson() {
        return productPerson;
    }

    public void setProductPerson(String productPerson) {
        this.productPerson = productPerson;
    }


    public String getCustomerId() {
        return customerId;
    }

    public void setCustomerId(String customerId) {
        this.customerId = customerId;
    }

    public String getActComment() {
        return actComment;
    }

    public void setActComment(String actComment) {
        this.actComment = actComment;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getApplyStart() {
        return applyStart;
    }

    public void setApplyStart(String applyStart) {
        this.applyStart = applyStart;
    }

    public String getApplyEnd() {
        return applyEnd;
    }

    public void setApplyEnd(String applyEnd) {
        this.applyEnd = applyEnd;
    }

    public String getPublishStart() {
        return publishStart;
    }

    public void setPublishStart(String publishStart) {
        this.publishStart = publishStart;
    }

    public String getPublishEnd() {
        return publishEnd;
    }

    public void setPublishEnd(String publishEnd) {
        this.publishEnd = publishEnd;
    }
}
