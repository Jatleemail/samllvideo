package com.zh.smallvideo.entity;

public class ReportExportModel {
    private String simpleName;

    private String customerCode;

    private String wholeName;

    private String ownerPropName;

    private String typeName;

    private String saleGroupName;

    private String subjectName;

    private String mediaName;

    private String lineName;

    private String userName;

    private double picCount;

    private double videoCount;

    private double totalCount;

    private double ctotal;

    private double ptotal;

    private String crate;

    private String prate;

    public ReportExportModel() {
    }

    public ReportExportModel(String simpleName, String userName, double picCount, double videoCount, double totalCount, double ctotal, double ptotal, String crate, String prate) {
        this.simpleName = simpleName;
        this.userName = userName;
        this.picCount = picCount;
        this.videoCount = videoCount;
        this.totalCount = totalCount;
        this.ctotal = ctotal;
        this.ptotal = ptotal;
        this.crate = crate;
        this.prate = prate;
    }

    public String getSimpleName() {
        return simpleName;
    }

    public void setSimpleName(String simpleName) {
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

    public String getCrate() {
        return crate;
    }

    public void setCrate(String crate) {
        this.crate = crate;
    }

    public String getPrate() {
        return prate;
    }

    public void setPrate(String prate) {
        this.prate = prate;
    }

    public String getMediaName() {
        return mediaName;
    }

    public void setMediaName(String mediaName) {
        this.mediaName = mediaName;
    }

    public String getWholeName() {
        return wholeName;
    }

    public void setWholeName(String wholeName) {
        this.wholeName = wholeName;
    }

    public String getOwnerPropName() {
        return ownerPropName;
    }

    public void setOwnerPropName(String ownerPropName) {
        this.ownerPropName = ownerPropName;
    }

    public String getTypeName() {
        return typeName;
    }

    public void setTypeName(String typeName) {
        this.typeName = typeName;
    }

    public String getSaleGroupName() {
        return saleGroupName;
    }

    public void setSaleGroupName(String saleGroupName) {
        this.saleGroupName = saleGroupName;
    }

    public String getSubjectName() {
        return subjectName;
    }

    public void setSubjectName(String subjectName) {
        this.subjectName = subjectName;
    }

    public String getLineName() {
        return lineName;
    }

    public void setLineName(String lineName) {
        this.lineName = lineName;
    }

    public String getCustomerCode() {
        return customerCode;
    }

    public void setCustomerCode(String customerCode) {
        this.customerCode = customerCode;
    }
}
