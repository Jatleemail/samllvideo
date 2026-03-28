package com.zh.smallvideo.service.impl;

import com.zh.smallvideo.common.CommonConst;
import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.Customer;
import com.zh.smallvideo.entity.Dict;
import com.zh.smallvideo.mapper.DictMapper;
import com.zh.smallvideo.service.DictService;
import com.zh.smallvideo.util.IdUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

import java.util.*;

@Service
public class DictServiceImpl implements DictService {

    @Autowired
    private DictMapper dictMapper;

    @Override
    public Map<String, Object> findDictListByPage(int pageIndex, int pageSize, String field, String value) {
        List<Dict> list;
        int count = 0;
        if (StringUtils.isEmpty(value)) {
            list = dictMapper.findDictListByPage(pageIndex, pageSize);
            count = dictMapper.findTotalCount();
        } else {
            list = dictMapper.findAll();
        }
        List<Dict> filterList = new ArrayList<>();
        for (Dict model : list) {
            String parentName = model.getType();
            String name = model.getName();
            if (!StringUtils.isEmpty(field) && !StringUtils.isEmpty(value)) {
                if ("dictType".equals(field) && parentName != null && parentName.contains(value)) {
                    filterList.add(model);
                } else if ("dictVal".equals(field) && name != null && name.contains(value)) {
                    filterList.add(model);
                }
            } else {
                filterList.add(model);
            }

        }
        if (!StringUtils.isEmpty(field) && !StringUtils.isEmpty(value)) {
            count = filterList.size();
            if (count > 0) {
                int totalPage = count % pageSize == 0 ? count / pageSize : count / pageSize + 1;
                // 当前第几页数据
                int currentPage = Math.min(totalPage, pageIndex);
                // 起始索引
                int fromIndex = pageSize * (currentPage - 1);
                // 结束索引
                int toIndex = Math.min(pageSize * currentPage, count);
                list = filterList.subList(fromIndex, toIndex);
            } else {
                list = filterList;
            }

        }

        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        map.put("list", list);
        map.put("totalCount", count);
        return map;
    }

    @Override
    public void addDict(Dict dict) {
        String id = IdUtils.getUUID();
        dict.setId(id);
        String parentId = dict.getParentId();
        dict.setType(parentId);
        dictMapper.addOneInstance(dict);
    }

    @Override
    public void updateById(Dict dict) {
        dictMapper.updateById(dict);
    }

    @Override
    public List<Dict> findDictByType(String type) {
        return dictMapper.findDictByType(type);
    }

    @Override
    public List<Dict> findDictByParent(String parentId) {
        return dictMapper.findDictByParent(parentId);
    }

    @Override
    public List<String> findDictStrByParent(String parentId) {
        return dictMapper.findDictNameByParent(parentId);
    }

    @Override
    public String computeAgeLevel(String cardNum) {
        Calendar cal = Calendar.getInstance();
        int yearNow = cal.get(Calendar.YEAR);
        int monthNow = cal.get(Calendar.MONTH) + 1;
        int dayNow = cal.get(Calendar.DATE);
        int year = Integer.parseInt(cardNum.substring(6, 10));
        int month = Integer.parseInt(cardNum.substring(10, 12));
        int day = Integer.parseInt(cardNum.substring(12, 14));
        int age = 0;
        if ((month < monthNow) || (month == monthNow && day <= dayNow)) {
            age = yearNow - year;
        } else {
            age = yearNow - year - 1;
        }
        List<Dict> list = dictMapper.findDictByParent("actor_agelevel");
        for (Dict dict : list) {
            String desc = dict.getDescription();
            if (!StringUtils.isEmpty(desc) && desc.contains("~")) {
                String[] arr = desc.split("~");
                int min = Integer.parseInt(arr[0]);
                int max = Integer.parseInt(arr[1]);
                if (age >= min && age <= max) {
                    return dict.getName();
                }
            }
        }
        return "";
    }

    @Override
    public int findDictCountByAge(String val) {
        if (!StringUtils.isEmpty(val)) {
            String[] arr1 = val.split("~");
            int low = Integer.parseInt(arr1[0]);
            int heigh = Integer.parseInt(arr1[1]);
            List<Dict> list = dictMapper.findDictByParent("actor_agelevel");
            for (Dict dict : list) {
                String desc = dict.getDescription();
                if (!StringUtils.isEmpty(desc) && desc.contains("~")) {
                    String[] arr = desc.split("~");
                    int min = Integer.parseInt(arr[0]);
                    int max = Integer.parseInt(arr[1]);
                    if (!(low > max || heigh < min)) {
                        return 1;
                    }
                }
            }
        }
        return 0;
    }

    @Override
    public List<Dict> findCustomerDicts() {
        return dictMapper.findCustomerDicts();
    }

    @Override
    public int findDictCountByName(String name, String parentId) {
        return dictMapper.findDictCountByName(name, parentId);
    }

    @Override
    public Dict findDictById(String id) {
        return dictMapper.findDictById(id);
    }

    @Override
    public RespBean deleteById(String id) {
        //查询是否被使用
        Dict dict = dictMapper.findDictById(id);
        String type = dict.getType();
        if (!StringUtils.isEmpty(type)) {
            String[] arr = type.split("_");
            if (arr.length == 2) {
                int count = 0;
                if (!"actor_agelevel".equals(type)) {
                    count = dictMapper.findCountByField(arr[0], arr[1], id);
                }
                if (count > 0) {
                    return RespBean.succ("exist", null);
                } else {
                    List<Dict> children = dictMapper.findDictByParent(id);
                    if (children != null && children.size() > 0) {
                        return RespBean.succ("exist", null);
                    }
                    dictMapper.deleteById(id);
                    return RespBean.succ(null);
                }
            }
        }
        return RespBean.succ(null);
    }

    @Override
    public List<Customer> findByNames(String[] names) {
       return dictMapper.findIdsByNames(names);
    }
}
