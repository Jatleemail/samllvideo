package com.zh.smallvideo.entity;

public class SqlResModel {

    private String customerid;

    private String channelid;

    private String userId;

    private double piccount;

    private double videocount;

    private double totalcount;

    public SqlResModel() {
    }

    public SqlResModel(String customerid, String channelid, String userId, double videocount) {
        this.customerid = customerid;
        this.channelid = channelid;
        this.userId = userId;
        this.videocount = videocount;
    }


    public String getUserId() {
        return userId;
    }

    public void setUserId(String userId) {
        this.userId = userId;
    }

    public String getCustomerid() {
        return customerid;
    }

    public void setCustomerid(String customerid) {
        this.customerid = customerid;
    }

    public double getPiccount() {
        return piccount;
    }

    public void setPiccount(double piccount) {
        this.piccount = piccount;
    }

    public double getVideocount() {
        return videocount;
    }

    public void setVideocount(double videocount) {
        this.videocount = videocount;
    }

    public double getTotalcount() {
        return totalcount;
    }

    public void setTotalcount(double totalcount) {
        this.totalcount = totalcount;
    }

    public String getChannelid() {
        return channelid;
    }

    public void setChannelid(String channelid) {
        this.channelid = channelid;
    }
}
