package com.zh.smallvideo.mapper;

import com.zh.smallvideo.entity.Customer;
import com.zh.smallvideo.entity.Dict;
import org.apache.ibatis.annotations.Param;

import java.util.List;

public interface DictMapper {

    List<Dict> findDictListByPage(@Param("pageIndex") int pageIndex, @Param("pageSize") int pageSize);

    int findTotalCount();

    int updateById(Dict dict);

    int addOneInstance(Dict dict);

    List<Dict> findDictByType(@Param("type") String type);

    List<Dict> findDictByParent(@Param("parentId") String parentId);

    List<Dict> findCustomerDicts();

    int findDictCountByName(@Param("name") String name, @Param("parentId") String parentId);

    Dict findDictById(@Param("id") String id);

    int deleteById(@Param("id") String id);

    int findCountByField(@Param("tableName") String tableName, @Param("fieldName") String fieldName, @Param("fieldVal") String fieldVal);

    int findCountByCondition(@Param("tableName") String tableName, @Param("condition") String condition);

    List<Dict> findAll();

    List<String> findDictNameByParent(@Param("parentId") String parentId);

    List<Customer> findIdsByNames(@Param("names") String[] names);
}
