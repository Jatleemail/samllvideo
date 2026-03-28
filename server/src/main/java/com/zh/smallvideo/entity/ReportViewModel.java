package com.zh.smallvideo.entity;

public class ReportViewModel {

    private String simpleName;

    private Customer customer;

    private Channel channel;

    private String userName;

    private double picCount;

    private double videoCount;

    private double totalCount;

    private double ctotal;

    private double ptotal;

    private double crate;

    private double prate;

    public ReportViewModel() {
    }

    public ReportViewModel(String simpleName, Customer customer, String userName, double picCount, double videoCount, double totalCount) {
        this.userName = userName;
        this.picCount = picCount;
        this.videoCount = videoCount;
        this.totalCount = totalCount;
        this.customer = customer;
        this.simpleName = simpleName;
    }

    public ReportViewModel(String simpleName, Customer customer, String userName, double picCount, double videoCount, double totalCount, double ctotal, double ptotal, double crate, double prate) {
        this.userName = userName;
        this.picCount = picCount;
        this.videoCount = videoCount;
        this.totalCount = totalCount;
        this.ctotal = ctotal;
        this.ptotal = ptotal;
        this.crate = crate;
        this.prate = prate;
        this.customer = customer;
        this.simpleName = simpleName;
    }

    public String getUserName() {
        return userName;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public double getPicCount() {
        return picCount;
    }

    public void setPicCount(double picCount) {
        this.picCount = picCount;
    }

    public double getVideoCount() {
        return videoCount;
    }

    public void setVideoCount(double videoCount) {
        this.videoCount = videoCount;
    }

    public double getTotalCount() {
        return totalCount;
    }

    public void setTotalCount(double totalCount) {
        this.totalCount = totalCount;
    }

    public double getCtotal() {
        return ctotal;
    }

    public void setCtotal(double ctotal) {
        this.ctotal = ctotal;
    }

    public double getPtotal() {
        return ptotal;
    }

    public void setPtotal(double ptotal) {
        this.ptotal = ptotal;
    }

    public double getCrate() {
        return crate;
    }

    public void setCrate(double crate) {
        this.crate = crate;
    }

    public double getPrate() {
        return prate;
    }

    public void setPrate(double prate) {
        this.prate = prate;
    }

    public Customer getCustomer() {
        return customer;
    }

    public void setCustomer(Customer customer) {
        this.customer = customer;
    }

    public String getSimpleName() {
        return simpleName;
    }

    public void setSimpleName(String simpleName) {
        this.simpleName = simpleName;
    }

    public Channel getChannel() {
        return channel;
    }

    public void setChannel(Channel channel) {
        this.channel = channel;
    }
}
