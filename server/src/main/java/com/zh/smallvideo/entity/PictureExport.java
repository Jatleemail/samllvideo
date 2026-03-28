package com.zh.smallvideo.entity;

public class PictureExport {

    private String picNum;

    private String applyPersonName;

    private String applyGroup;

    private String applyTime;

    private String publishTime;

    private String customerCode;

    private String simpleName;

    private String mediaName;

    private String lineName;

    private String productPersonName;

    private String productGroup;

    private String status;

    public PictureExport() {
    }

    public PictureExport(String picNum, String applyPersonName, String applyGroup, String applyTime, String publishTime, String simpleName, String mediaName, String lineName, String productPersonName, String productGroup, String status) {
        this.picNum = picNum;
        this.applyPersonName = applyPersonName;
        this.applyGroup = applyGroup;
        this.applyTime = applyTime;
        this.publishTime = publishTime;
        this.simpleName = simpleName;
        this.mediaName = mediaName;
        this.lineName = lineName;
        this.productPersonName = productPersonName;
        this.productGroup = productGroup;
        this.status = status;
    }

    public String getPicNum() {
        return picNum;
    }

    public void setPicNum(String picNum) {
        this.picNum = picNum;
    }

    public String getApplyPersonName() {
        return applyPersonName;
    }

    public void setApplyPersonName(String applyPersonName) {
        this.applyPersonName = applyPersonName;
    }

    public String getApplyGroup() {
        return applyGroup;
    }

    public void setApplyGroup(String applyGroup) {
        this.applyGroup = applyGroup;
    }

    public String getApplyTime() {
        return applyTime;
    }

    public void setApplyTime(String applyTime) {
        this.applyTime = applyTime;
    }

    public String getPublishTime() {
        return publishTime;
    }

    public void setPublishTime(String publishTime) {
        this.publishTime = publishTime;
    }

    public String getSimpleName() {
        return simpleName;
    }

    public void setSimpleName(String simpleName) {
        this.simpleName = simpleName;
    }

    public String getMediaName() {
        return mediaName;
    }

    public void setMediaName(String mediaName) {
        this.mediaName = mediaName;
    }

    public String getLineName() {
        return lineName;
    }

    public void setLineName(String lineName) {
        this.lineName = lineName;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getProductPersonName() {
        return productPersonName;
    }

    public void setProductPersonName(String productPersonName) {
        this.productPersonName = productPersonName;
    }

    public String getProductGroup() {
        return productGroup;
    }

    public void setProductGroup(String productGroup) {
        this.productGroup = productGroup;
    }

    public String getCustomerCode() {
        return customerCode;
    }

    public void setCustomerCode(String customerCode) {
        this.customerCode = customerCode;
    }
}
