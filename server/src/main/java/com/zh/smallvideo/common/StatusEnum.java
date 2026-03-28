package com.zh.smallvideo.common;

public enum StatusEnum {

    start(0, "禁用"),
    stop(1, "启用");

    public int index;

    public String name;

    public static String getNameByIndex(int status) {
        for (StatusEnum statusEnum : StatusEnum.values()) {
            if (statusEnum.index == status) {
                return statusEnum.name;
            }
        }
        return "";
    }

    StatusEnum(int index, String name) {
        this.index = index;
        this.name = name;
    }
}
