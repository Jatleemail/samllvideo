package com.zh.smallvideo.common;

public enum ExportTableEnum {

    channel("channel", "渠道表"),
    customer("customer", "客户表"),
    user("user", "用户表"),
    actor("actor", "演员表"),
    picture("picture", "图片表"),
    video("video", "视频表"),
    stage("stage", "道具表");

    public String name;

    public String nameZh;

    ExportTableEnum(String name, String nameZh) {
        this.name = name;
        this.nameZh = nameZh;
    }

    public static String findZhByName(String name) {
        for (ExportTableEnum tableEnum : ExportTableEnum.values()) {
            if (name.equals(tableEnum.name)) {
                return tableEnum.nameZh;
            }
        }
        return "";
    }
}
