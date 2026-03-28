package com.zh.smallvideo.entity;

public class VideoResult {

    private String customerid;

    private String channelid;

    private String productperson;

    private String photoperson;

    private String directorperson;

    private String videotype;

    public String getCustomerid() {
        return customerid;
    }

    public void setCustomerid(String customerid) {
        this.customerid = customerid;
    }

    public String getProductperson() {
        return productperson;
    }

    public void setProductperson(String productperson) {
        this.productperson = productperson;
    }

    public String getPhotoperson() {
        return photoperson;
    }

    public void setPhotoperson(String photoperson) {
        this.photoperson = photoperson;
    }

    public String getDirectorperson() {
        return directorperson;
    }

    public void setDirectorperson(String directorperson) {
        this.directorperson = directorperson;
    }

    public String getVideotype() {
        return videotype;
    }

    public void setVideotype(String videotype) {
        this.videotype = videotype;
    }

    public String getChannelid() {
        return channelid;
    }

    public void setChannelid(String channelid) {
        this.channelid = channelid;
    }
}
