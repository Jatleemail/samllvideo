package com.zh.smallvideo.common;

public enum ClassifyEnum {

    product("userinfo_classify_9", "制作"),
    design("userinfo_classify_12", "设计"),
    sale("userinfo_classify_1", "销售"),
    youhua("userinfo_classify_3", "优化"),
    tongchou("userinfo_classify_5", "统筹");

    public String index;

    public String name;


    ClassifyEnum(String index, String name) {
        this.index = index;
        this.name = name;
    }
}
