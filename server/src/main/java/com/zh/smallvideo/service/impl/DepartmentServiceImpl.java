package com.zh.smallvideo.service.impl;

import com.zh.smallvideo.common.CommonConst;
import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.Department;
import com.zh.smallvideo.entity.Dict;
import com.zh.smallvideo.mapper.DepartmentMapper;
import com.zh.smallvideo.service.DepartmentService;
import com.zh.smallvideo.service.DictService;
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
public class DepartmentServiceImpl implements DepartmentService {

    @Autowired
    private DepartmentMapper departmentMapper;

    @Autowired
    @Lazy
    private UserInfoService userInfoService;

    @Autowired
    private DictService dictService;

    @Override
    public Map<String, Object> findListByParentId(String id, int level, int pageIndex, int pageSize) {
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<Department> list = new ArrayList<>();
        int totalCount = 0;
        switch (level) {
            case 0:
                list = departmentMapper.findListByParentIdAndPage("", pageIndex, pageSize);
                totalCount = departmentMapper.findCountByParentId("");
                break;
            case 1:
                list = departmentMapper.findListByParentIdAndPage(id, pageIndex, pageSize);
                totalCount = departmentMapper.findCountByParentId(id);
                break;
            case 2:
                Department department = departmentMapper.findById(id);
                if (department != null) {
                    list.add(department);
                    totalCount = 1;
                }
                break;
            default:
                break;
        }

        map.put("list", list);
        map.put("totalCount", totalCount);
        return map;
    }

    @Override
    public int addOneInstance(Department department) {
        department.setId(IdUtils.getUUID());
        return departmentMapper.addOneInstance(department);
    }

    @Override
    public int updateById(Department department) {
        return departmentMapper.updateById(department);
    }

    @Override
    public RespBean deleteById(String id) {
        //查询是否被使用
        int count = userInfoService.findUserCountByDepart(id);
        if (count > 0) {
            return RespBean.succ("exist", null);
        } else {
            departmentMapper.deleteById(id);
            return RespBean.succ(null);
        }

    }

    @Override
    public int findCountByName(String name, String id) {
        List<Department> list = departmentMapper.findByName(name);
        if (StringUtils.isBlank(id)) {
            return list.size();
        } else {
            if (list != null && list.size() == 1 && list.get(0).getId().equals(id)) {
                return 0;
            } else {
                return list.size();
            }
        }
    }

    @Override
    public List<Department> findTreeData() {
        List<Dict> dicts = dictService.findDictByParent("customer_type");
        List<Dict> classify = dictService.findDictByParent("department_classify");
        List<Department> list = new ArrayList<>();
        Department Department;
        List<Department> children;
        for (Dict dict : dicts) {
            Department = new Department();
            Department.setId(dict.getId());
            Department.setName(dict.getName());
            Department.setLevel(1);
            Department.setIcon("el-icon-menu");
            children = new ArrayList<>();
            Department child;
            for (Dict dict1 : classify) {
                child = new Department();
                child.setId(dict1.getId());
                child.setLevel(2);
                child.setName(dict1.getName());
                child.setIcon("el-icon-notebook-2");
                child.setCompanyId(dict.getId());
                children.add(child);
            }
            Department.setChildren(children);
            list.add(Department);
        }
        Department root = new Department();
        root.setId("0");
        root.setIcon("el-icon-s-home");
        root.setLevel(0);
        root.setName("公司");
        root.setChildren(list);
        List<Department> result = new ArrayList<>();
        result.add(root);
        return result;
    }

    @Override
    public List<Department> findTreeDataForUser() {
        List<Dict> dicts = dictService.findDictByParent("customer_type");
        List<Department> list = new ArrayList<>();
        Department Department;
        List<Department> children;
        for (Dict dict : dicts) {
            Department = new Department();
            Department.setId(dict.getId());
            Department.setName(dict.getName());
            Department.setLevel(1);
            Department.setIcon("el-icon-menu");
            children = departmentMapper.findByParentId(dict.getId());
            for (Department department : children) {
                department.setIcon("el-icon-notebook-2");
            }
            if (children.size() > 0) {
                Department.setChildren(children);
            }
            list.add(Department);
        }
        Department root = new Department();
        root.setId("0");
        root.setIcon("el-icon-s-home");
        root.setLevel(0);
        root.setName("公司");
        root.setChildren(list);
        List<Department> result = new ArrayList<>();
        result.add(root);
        return result;
    }

    @Override
    public List<Department> findAll() {
        return departmentMapper.findAll();
    }

    @Override
    public List<Department> findByParentId(String companyId) {
        return departmentMapper.findByParentId(companyId);
    }

    @Override
    public Department findById(String id) {
        return departmentMapper.findById(id);
    }

    @Override
    public List<Department> findByCompanyAndClassify(String company, String classify) {
        return departmentMapper.findByCompanyAndClassify(company, classify);
    }

    @Override
    public RespBean batchDelete(List<Department> list) {
        List<String> failed = new ArrayList<>();
        List<String> delete = new ArrayList<>();
        for (Department department : list) {
            String id = department.getId();
            int count = userInfoService.findUserCountByDepart(id);
            if (count > 0) {
                failed.add(department.getName());
            } else {
                delete.add(id);
            }
        }
        int succ = 0;
        if (delete.size() > 0) {
            succ = departmentMapper.batchDelete(delete);
        }
        String msg = "成功删除" + succ + "条";
        if (failed.size() > 0) {
            msg = msg + "," + failed.size() + "条数据已被使用，禁止删除！";
        }
        return RespBean.succ(msg, null);
    }
}
