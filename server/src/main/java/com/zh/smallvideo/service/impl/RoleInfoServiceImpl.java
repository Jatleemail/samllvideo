package com.zh.smallvideo.service.impl;

import com.zh.smallvideo.common.CommonConst;
import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.MenuPermit;
import com.zh.smallvideo.entity.RoleInfo;
import com.zh.smallvideo.entity.RoleRelation;
import com.zh.smallvideo.entity.UserInfo;
import com.zh.smallvideo.mapper.RoleInfoMapper;
import com.zh.smallvideo.service.RoleInfoService;
import com.zh.smallvideo.service.UserInfoService;
import com.zh.smallvideo.util.IdUtils;
import org.junit.platform.commons.util.StringUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class RoleInfoServiceImpl implements RoleInfoService {

    @Autowired
    private RoleInfoMapper roleInfoMapper;

    @Autowired
    @Lazy
    private UserInfoService userInfoService;

    @Override
    public Map<String, Object> findListByPage(int pageIndex, int pageSize) {
        List<RoleInfo> list = roleInfoMapper.findListByCondition(pageIndex, pageSize);
        for (RoleInfo roleInfo : list) {
            String roleId = roleInfo.getId();
            List<String> users = roleInfoMapper.findUsersByRoleId(roleId);
            roleInfo.setUserCount(users.size());
            roleInfo.setUserList(users);
            List<MenuPermit> menuPermits = roleInfoMapper.findPermitsByRoleId(roleId);
            roleInfo.setMenuPermits(menuPermits);
        }
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        map.put("list", list);
        map.put("totalCount", roleInfoMapper.findTotalCount());
        return map;
    }

    @Override
    public void addOneInstance(RoleInfo roleInfo) {
        String id = IdUtils.getUUID();
        roleInfo.setId(id);
        roleInfoMapper.addOneInstance(roleInfo);
        List<MenuPermit> list = roleInfo.getMenuPermits();
        if (list != null && list.size() > 0) {
            for (MenuPermit menuPermit : list) {
                menuPermit.setRoleId(id);
                menuPermit.setId(IdUtils.getUUID());
            }
            roleInfoMapper.addPermits(list);
        }
    }

    @Override
    public void updateById(RoleInfo roleInfo) {
        roleInfoMapper.updateById(roleInfo);
        List<MenuPermit> permits = roleInfo.getMenuPermits();
        if (permits != null && permits.size() > 0) {
            String id = permits.get(0).getId();
            if (StringUtils.isBlank(id)) {
                for (MenuPermit menuPermit : permits) {
                    menuPermit.setId(IdUtils.getUUID());
                }
                roleInfoMapper.addPermits(permits);
            } else {
                for (MenuPermit permit : permits) {
                    roleInfoMapper.updatePermits(permit);
                }

            }

        }
    }

    @Override
    public void updateUsers(List<String> users, String id) {
        roleInfoMapper.deleteRelationsByRoleId(id);
        List<RoleRelation> list = new ArrayList<>();
        List<UserInfo> all = userInfoService.findAll();
        Map<String, String> userMap = convertToMap(all);
        for (String str : users) {
            RoleRelation roleRelation = new RoleRelation();
            roleRelation.setId(IdUtils.getUUID());
            roleRelation.setRoleId(id);
            roleRelation.setUserId(userMap.get(str));
            list.add(roleRelation);
        }
        if (list.size() > 0) {
            roleInfoMapper.addRelations(list);
        }
    }

    @Override
    public void addRelations(List<RoleRelation> list) {
        roleInfoMapper.addRelations(list);
    }

    private Map<String, String> convertToMap(List<UserInfo> all) {
        Map<String, String> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        for (UserInfo userInfo : all) {
            map.put(userInfo.getUsername(), userInfo.getId());
        }
        return map;
    }

    @Override
    public RespBean deleteById(String id) {
        int count = roleInfoMapper.findUserCountByRoleId(id);
        if (count > 0) {
            return RespBean.succ("exist");
        } else {
            roleInfoMapper.deleteById(id);
            return RespBean.succ(null);
        }
    }

    @Override
    public RespBean batchDelete(List<RoleInfo> list) {
        List<String> failed = new ArrayList<>();
        List<String> delete = new ArrayList<>();
        for (RoleInfo roleInfo : list) {
            int count = roleInfoMapper.findUserCountByRoleId(roleInfo.getId());
            if (count > 0) {
                failed.add(roleInfo.getRoleName());
            } else {
                delete.add(roleInfo.getId());
            }
        }
        if (failed.size() > 0) {
            return RespBean.succ("exist", failed);
        }
        if (delete.size() > 0) {
            roleInfoMapper.deleteByIds(delete);
            return RespBean.succ(null);
        }
        return RespBean.succ(null);
    }

    @Override
    public int findCountByRolename(String roleName) {
        return roleInfoMapper.findCountByRoleName(roleName);
    }


    @Override
    public void deleteRelationByUserId(String id) {
        roleInfoMapper.deleteRelationByUserId(id);
    }

    @Override
    public List<MenuPermit> findPermitsByUserId(String id) {
        return roleInfoMapper.findPermitsByUserId(id);
    }

    @Override
    public List<RoleInfo> findAll() {
        return roleInfoMapper.findAll();
    }
}
