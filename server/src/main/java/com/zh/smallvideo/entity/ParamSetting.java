package com.zh.smallvideo.entity;

public class ParamSetting {

    private Long id;

    private double editTotalRate;

    private double articTotalRate;

    private double articEdit;

    private double articDirector;

    private double realTotalRate;

    private double realEdit;

    private double realDirector;

    private double realCamera;

    public ParamSetting() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public double getEditTotalRate() {
        return editTotalRate;
    }

    public void setEditTotalRate(double editTotalRate) {
        this.editTotalRate = editTotalRate;
    }

    public double getArticTotalRate() {
        return articTotalRate;
    }

    public void setArticTotalRate(double articTotalRate) {
        this.articTotalRate = articTotalRate;
    }

    public double getArticEdit() {
        return articEdit;
    }

    public void setArticEdit(double articEdit) {
        this.articEdit = articEdit;
    }

    public double getArticDirector() {
        return articDirector;
    }

    public void setArticDirector(double articDirector) {
        this.articDirector = articDirector;
    }

    public double getRealTotalRate() {
        return realTotalRate;
    }

    public void setRealTotalRate(double realTotalRate) {
        this.realTotalRate = realTotalRate;
    }

    public double getRealEdit() {
        return realEdit;
    }

    public void setRealEdit(double realEdit) {
        this.realEdit = realEdit;
    }

    public double getRealDirector() {
        return realDirector;
    }

    public void setRealDirector(double realDirector) {
        this.realDirector = realDirector;
    }

    public double getRealCamera() {
        return realCamera;
    }

    public void setRealCamera(double realCamera) {
        this.realCamera = realCamera;
    }
}
