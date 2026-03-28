package com.zh.smallvideo.entity;

import java.util.List;

public class RoleInfo {

    private String id;

    private String roleName;

    private List<MenuPermit> menuPermits;

    private String remarks;

    private int userCount;

    private List<String> userList;


    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getRoleName() {
        return roleName;
    }

    public void setRoleName(String roleName) {
        this.roleName = roleName;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }


    public int getUserCount() {
        return userCount;
    }

    public void setUserCount(int userCount) {
        this.userCount = userCount;
    }

    public List<String> getUserList() {
        return userList;
    }

    public void setUserList(List<String> userList) {
        this.userList = userList;
    }

    public List<MenuPermit> getMenuPermits() {
        return menuPermits;
    }

    public void setMenuPermits(List<MenuPermit> menuPermits) {
        this.menuPermits = menuPermits;
    }
}
