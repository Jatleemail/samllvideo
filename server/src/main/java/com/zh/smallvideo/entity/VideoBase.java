package com.zh.smallvideo.entity;

public class VideoBase {


    private int count;

    private String productPerson;

    private String productGroup;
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

    public int getStatus() {
        return status;
    }

    public void setStatus(int status) {
        this.status = status;
    }

    public String getProductGroup() {
        return productGroup;
    }

    public void setProductGroup(String productGroup) {
        this.productGroup = productGroup;
    }
}
