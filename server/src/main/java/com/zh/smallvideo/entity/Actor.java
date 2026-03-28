package com.zh.smallvideo.entity;

import java.util.ArrayList;
import java.util.List;

public class Actor {

    private String id;

    private String actorName;

    private int actorSex;

    private String actorSexName;

    private String displayName;

    private String ageLevel;

    private String ageLevelName;

    private int price;

    private String comment;

    private String actorType;

    private String actorTypeName;

    private String phone;

    private String cardNum;

    private String cardPic;

    private String bankNum;

    private String bankDepart;

    private String email;

    private List<String> hangye = new ArrayList<>();

    private String hangyeName;

    private List<String> leixing = new ArrayList<>();

    private String leixingName;

    private String address;

    private List<String> juese = new ArrayList<>();

    private String jueseName;

    private String photoUrl;

    private String videoUrl;

    private String companyName;

    private String createTime;

    private String creator;

    private String cardType;

    private String cardTypeName;

    private List<FileData> cardFiles;

    private List<FileData> photoFiles;

    private List<FileData> videoFiles;

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getActorName() {
        return actorName;
    }

    public void setActorName(String actorName) {
        this.actorName = actorName;
    }

    public int getActorSex() {
        return actorSex;
    }

    public void setActorSex(int actorSex) {
        this.actorSex = actorSex;
    }

    public int getPrice() {
        return price;
    }

    public void setPrice(int price) {
        this.price = price;
    }

    public String getComment() {
        return comment;
    }

    public void setComment(String comment) {
        this.comment = comment;
    }

    public String getActorType() {
        return actorType;
    }

    public void setActorType(String actorType) {
        this.actorType = actorType;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getCardNum() {
        return cardNum;
    }

    public void setCardNum(String cardNum) {
        this.cardNum = cardNum;
    }

    public String getCardPic() {
        return cardPic;
    }

    public void setCardPic(String cardPic) {
        this.cardPic = cardPic;
    }

    public String getBankNum() {
        return bankNum;
    }

    public void setBankNum(String bankNum) {
        this.bankNum = bankNum;
    }

    public String getBankDepart() {
        return bankDepart;
    }

    public void setBankDepart(String bankDepart) {
        this.bankDepart = bankDepart;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public List<String> getHangye() {
        return hangye;
    }

    public void setHangye(List<String> hangye) {
        this.hangye = hangye;
    }

    public List<String> getLeixing() {
        return leixing;
    }

    public void setLeixing(List<String> leixing) {
        this.leixing = leixing;
    }

    public void setJuese(List<String> juese) {
        this.juese = juese;
    }

    public String getAgeLevel() {
        return ageLevel;
    }

    public void setAgeLevel(String ageLevel) {
        this.ageLevel = ageLevel;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getDisplayName() {
        return displayName;
    }

    public void setDisplayName(String displayName) {
        this.displayName = displayName;
    }

    public List<String> getJuese() {
        return juese;
    }

    public String getPhotoUrl() {
        return photoUrl;
    }

    public void setPhotoUrl(String photoUrl) {
        this.photoUrl = photoUrl;
    }

    public String getVideoUrl() {
        return videoUrl;
    }

    public void setVideoUrl(String videoUrl) {
        this.videoUrl = videoUrl;
    }

    public String getActorSexName() {
        return actorSexName;
    }

    public void setActorSexName(String actorSexName) {
        this.actorSexName = actorSexName;
    }

    public String getHangyeName() {
        return hangyeName;
    }

    public void setHangyeName(String hangyeName) {
        this.hangyeName = hangyeName;
    }

    public String getLeixingName() {
        return leixingName;
    }

    public void setLeixingName(String leixingName) {
        this.leixingName = leixingName;
    }

    public String getJueseName() {
        return jueseName;
    }

    public void setJueseName(String jueseName) {
        this.jueseName = jueseName;
    }

    public String getActorTypeName() {
        return actorTypeName;
    }

    public void setActorTypeName(String actorTypeName) {
        this.actorTypeName = actorTypeName;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public List<FileData> getCardFiles() {
        return cardFiles;
    }

    public void setCardFiles(List<FileData> cardFiles) {
        this.cardFiles = cardFiles;
    }

    public List<FileData> getPhotoFiles() {
        return photoFiles;
    }

    public void setPhotoFiles(List<FileData> photoFiles) {
        this.photoFiles = photoFiles;
    }

    public List<FileData> getVideoFiles() {
        return videoFiles;
    }

    public void setVideoFiles(List<FileData> videoFiles) {
        this.videoFiles = videoFiles;
    }

    public String getCreateTime() {
        return createTime;
    }

    public void setCreateTime(String createTime) {
        this.createTime = createTime;
    }

    public String getAgeLevelName() {
        return ageLevelName;
    }

    public void setAgeLevelName(String ageLevelName) {
        this.ageLevelName = ageLevelName;
    }

    public String getCreator() {
        return creator;
    }

    public void setCreator(String creator) {
        this.creator = creator;
    }

    public String getCardType() {
        return cardType;
    }

    public void setCardType(String cardType) {
        this.cardType = cardType;
    }

    public String getCardTypeName() {
        return cardTypeName;
    }

    public void setCardTypeName(String cardTypeName) {
        this.cardTypeName = cardTypeName;
    }
}
