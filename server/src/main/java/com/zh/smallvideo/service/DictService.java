package com.zh.smallvideo.service;

import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.Customer;
import com.zh.smallvideo.entity.Dict;

import java.util.List;
import java.util.Map;

public interface DictService {

    Map<String, Object> findDictListByPage(int pageIndex, int pageSize, String field, String value);

    void addDict(Dict dict);

    void updateById(Dict dict);

    List<Dict> findDictByType(String type);

    List<Dict> findCustomerDicts();

    int findDictCountByName(String name, String parentId);

    Dict findDictById(String id);

    RespBean deleteById(String id);

    List<Dict> findDictByParent(String parentId);

    String computeAgeLevel(String cardnum);

    int findDictCountByAge(String val);

    List<String> findDictStrByParent(String parentId);

    List<Customer> findByNames(String[] names);
}
