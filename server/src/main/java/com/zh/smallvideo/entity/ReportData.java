package com.zh.smallvideo.entity;

public class ReportData {

    private double piccount;

    private double videocount;

    private double totalcount;

    private Customer customer;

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

    public Customer getCustomer() {
        return customer;
    }

    public void setCustomer(Customer customer) {
        this.customer = customer;
    }
}
