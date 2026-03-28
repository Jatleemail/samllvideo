package com.zh.smallvideo.common;

public class RespBean<T> {

    private String status;

    private String msg;

    private T data;

    public static <T> RespBean<T> succ(T data) {
        return new RespBean(ResponseCode.OK.code, ResponseCode.OK.msg, data);
    }


    public static <T> RespBean<T> succ(String msg, T data) {
        return new RespBean(ResponseCode.OK.code, msg, data);
    }

    public static <T> RespBean<T> error(T data) {
        return new RespBean(ResponseCode.SERVICEEXCEPTION.code, ResponseCode.SERVICEEXCEPTION.msg, data);
    }

    public static <T> RespBean<T> error(String msg, T data) {
        return new RespBean(ResponseCode.SERVICEEXCEPTION.code, msg, data);
    }

    public RespBean(String status, String msg, T data) {
        this.status = status;
        this.msg = msg;
        this.data = data;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getMsg() {
        return msg;
    }

    public void setMsg(String msg) {
        this.msg = msg;
    }

    public T getData() {
        return data;
    }

    public void setData(T data) {
        this.data = data;
    }
}
