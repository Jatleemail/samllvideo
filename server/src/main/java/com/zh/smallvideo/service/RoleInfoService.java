package com.zh.smallvideo.service;

import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.MenuPermit;
import com.zh.smallvideo.entity.RoleInfo;
import com.zh.smallvideo.entity.RoleRelation;
import com.zh.smallvideo.entity.UserInfo;

import java.util.List;
import java.util.Map;

public interface RoleInfoService {

    Map<String, Object> findListByPage(int pageIndex, int pageSize);

    void addOneInstance(RoleInfo roleInfo);

    void updateById(RoleInfo roleInfo);

    void updateUsers(List<String> users, String id);

    RespBean deleteById(String id);

    RespBean batchDelete(List<RoleInfo> list);

    int findCountByRolename(String roleName);

    void deleteRelationByUserId(String id);

    List<MenuPermit> findPermitsByUserId(String id);

    List<RoleInfo> findAll();

    void addRelations(List<RoleRelation> list);

}
