package com.zh.smallvideo.service;

import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.Department;

import java.util.List;
import java.util.Map;

public interface DepartmentService {

    /**
     * 查询
     *
     * @param id
     * @param pageIndex
     * @param pageSize
     * @return
     */
    Map<String, Object> findListByParentId(String id, int level, int pageIndex, int pageSize);

    /**
     * 添加
     *
     * @param department
     * @return
     */
    int addOneInstance(Department department);

    /**
     * 修改
     *
     * @param department
     * @return
     */
    int updateById(Department department);

    /**
     * 删除
     *
     * @param id
     * @return
     */
    RespBean deleteById(String id);

    /**
     * 校验名称
     *
     * @param name
     * @return
     */
    int findCountByName(String name, String id);


    /**
     * 查询树形
     *
     * @return
     */
    List<Department> findTreeData();


    List<Department> findTreeDataForUser();

    List<Department> findAll();

    List<Department> findByParentId(String companyId);

    RespBean batchDelete(List<Department> list);

    Department findById(String id);

    List<Department> findByCompanyAndClassify(String company, String classify);
}
