package com.zh.smallvideo.entity;

import java.util.List;

public class VideoModel {

    private long id;

    private String videoNum;

    private String videoType;

    private String videoTypeName;

    private String productGroup;

    private String productPerson;

    private String productPersonName;

    private int status;

    private String statusName;

    private String applyPerson;

    private String applyPersonName;

    private String applyGroup;

    private String applyTime;

    private String publishTime;

    private String customerId;

    private String customerCode;

    private String simpleName;

    private String channelId;

    private String mediaName;

    private String lineName;

    private String photoPerson;

    private String photoPersonName;

    private String directorPerson;

    private String directorPersonName;

    private String actComment;

    private String videoUrl;

    private String commentName;

    private String createTime;

    List<String> selectData;

    private List<FileData> fileIds;

    public String getCommentName() {
        return commentName;
    }

    public void setCommentName(String commentName) {
        this.commentName = commentName;
    }

    public long getId() {
        return id;
    }

    public void setId(long id) {
        this.id = id;
    }

    public String getVideoNum() {
        return videoNum;
    }

    public void setVideoNum(String videoNum) {
        this.videoNum = videoNum;
    }

    public String getVideoType() {
        return videoType;
    }

    public void setVideoType(String videoType) {
        this.videoType = videoType;
    }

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

    public String getProductPersonName() {
        return productPersonName;
    }

    public void setProductPersonName(String productPersonName) {
        this.productPersonName = productPersonName;
    }

    public int getStatus() {
        return status;
    }

    public void setStatus(int status) {
        this.status = status;
    }

    public String getStatusName() {
        return statusName;
    }

    public void setStatusName(String statusName) {
        this.statusName = statusName;
    }

    public String getApplyPerson() {
        return applyPerson;
    }

    public void setApplyPerson(String applyPerson) {
        this.applyPerson = applyPerson;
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

    public String getCustomerId() {
        return customerId;
    }

    public void setCustomerId(String customerId) {
        this.customerId = customerId;
    }

    public String getSimpleName() {
        return simpleName;
    }

    public void setSimpleName(String simpleName) {
        this.simpleName = simpleName;
    }

    public String getChannelId() {
        return channelId;
    }

    public void setChannelId(String channelId) {
        this.channelId = channelId;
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

    public String getPhotoPerson() {
        return photoPerson;
    }

    public void setPhotoPerson(String photoPerson) {
        this.photoPerson = photoPerson;
    }

    public String getDirectorPerson() {
        return directorPerson;
    }

    public void setDirectorPerson(String directorPerson) {
        this.directorPerson = directorPerson;
    }

    public String getDirectorPersonName() {
        return directorPersonName;
    }

    public void setDirectorPersonName(String directorPersonName) {
        this.directorPersonName = directorPersonName;
    }

    public String getActComment() {
        return actComment;
    }

    public void setActComment(String actComment) {
        this.actComment = actComment;
    }

    public String getVideoUrl() {
        return videoUrl;
    }

    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
    }

    public List<String> getSelectData() {
        return selectData;
    }

    public void setSelectData(List<String> selectData) {
        this.selectData = selectData;
    }

    public String getVideoTypeName() {
        return videoTypeName;
    }

    public void setVideoTypeName(String videoTypeName) {
        this.videoTypeName = videoTypeName;
    }

    public String getPhotoPersonName() {
        return photoPersonName;
    }

    public void setPhotoPersonName(String photoPersonName) {
        this.photoPersonName = photoPersonName;
    }

    public List<FileData> getFileIds() {
        return fileIds;
    }

    public void setFileIds(List<FileData> fileIds) {
        this.fileIds = fileIds;
    }

    public String getCreateTime() {
        return createTime;
    }

    public void setCreateTime(String createTime) {
        this.createTime = createTime;
    }

    public String getCustomerCode() {
        return customerCode;
    }

    public void setCustomerCode(String customerCode) {
        this.customerCode = customerCode;
    }
}
