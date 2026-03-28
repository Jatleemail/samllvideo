package com.zh.smallvideo.entity;

import java.util.Date;
import java.util.List;
import java.util.Map;
import java.util.Set;

public class UserInfo {

    private String id;

    private String name;

    private String username;

    private String password;

    private String department;

    private String departmentName;

    private List<String> classifyId;

    private String classifyIds;

    private String classifyName;

    private String phone;

    private String email;

    private String idNumber;

    private String remarks;

    private String simpleName;

    private String statusName;

    private String company;

    private String ip;

    private String token;

    private List<String> roles;

    private String roleNames;

    private int status;

    private Date lastLogin;

    private Map<String, Integer> menuPermits;

    private Set<Integer> customerPermits;

    private Set<Integer> picturePermits;

    private Set<Integer> videoPermits;

    private Set<Integer> stagePermits;

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getIdNumber() {
        return idNumber;
    }

    public void setIdNumber(String idNumber) {
        this.idNumber = idNumber;
    }

    public String getRemarks() {
        return remarks;
    }

    public void setRemarks(String remarks) {
        this.remarks = remarks;
    }

    public String getDepartmentName() {
        return departmentName;
    }

    public void setDepartmentName(String departmentName) {
        this.departmentName = departmentName;
    }

    public int getStatus() {
        return status;
    }

    public void setStatus(int status) {
        this.status = status;
    }

    public String getStatusName() {
        return statusName;
    }

    public void setStatusName(String statusName) {
        this.statusName = statusName;
    }

    public String getSimpleName() {
        return simpleName;
    }

    public void setSimpleName(String simpleName) {
        this.simpleName = simpleName;
    }

    public Map<String, Integer> getMenuPermits() {
        return menuPermits;
    }

    public void setMenuPermits(Map<String, Integer> menuPermits) {
        this.menuPermits = menuPermits;
    }

    public String getCompany() {
        return company;
    }

    public void setCompany(String company) {
        this.company = company;
    }

    public List<String> getRoles() {
        return roles;
    }

    public void setRoles(List<String> roles) {
        this.roles = roles;
    }

    public String getRoleNames() {
        return roleNames;
    }

    public void setRoleNames(String roleNames) {
        this.roleNames = roleNames;
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getIp() {
        return ip;
    }

    public void setIp(String ip) {
        this.ip = ip;
    }

    public Date getLastLogin() {
        return lastLogin;
    }

    public void setLastLogin(Date lastLogin) {
        this.lastLogin = lastLogin;
    }

    public Set<Integer> getCustomerPermits() {
        return customerPermits;
    }

    public void setCustomerPermits(Set<Integer> customerPermits) {
        this.customerPermits = customerPermits;
    }

    public Set<Integer> getPicturePermits() {
        return picturePermits;
    }

    public void setPicturePermits(Set<Integer> picturePermits) {
        this.picturePermits = picturePermits;
    }

    public Set<Integer> getVideoPermits() {
        return videoPermits;
    }

    public void setVideoPermits(Set<Integer> videoPermits) {
        this.videoPermits = videoPermits;
    }

    public Set<Integer> getStagePermits() {
        return stagePermits;
    }

    public void setStagePermits(Set<Integer> stagePermits) {
        this.stagePermits = stagePermits;
    }

    public List<String> getClassifyId() {
        return classifyId;
    }

    public void setClassifyId(List<String> classifyId) {
        this.classifyId = classifyId;
    }

    public String getClassifyName() {
        return classifyName;
    }

    public void setClassifyName(String classifyName) {
        this.classifyName = classifyName;
    }

    public String getClassifyIds() {
        return classifyIds;
    }

    public void setClassifyIds(String classifyIds) {
        this.classifyIds = classifyIds;
    }
}
