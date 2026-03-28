package com.zh.smallvideo.common;

public enum ResponseCode {

    OK("200", "请求成功"),
    UNAUTHORIZED("401", "用户没有权限或token失效"),
    SERVICEEXCEPTION("500", "服务异常");

    public String code;

    public String msg;

    ResponseCode(String code, String msg) {
        this.code = code;
        this.msg = msg;
    }
}
