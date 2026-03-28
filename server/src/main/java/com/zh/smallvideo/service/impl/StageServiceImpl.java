package com.zh.smallvideo.service.impl;

import com.zh.smallvideo.common.*;
import com.zh.smallvideo.entity.*;
import com.zh.smallvideo.mapper.StageMapper;
import com.zh.smallvideo.service.DictService;
import com.zh.smallvideo.service.FileService;
import com.zh.smallvideo.service.StageService;
import com.zh.smallvideo.service.UserInfoService;
import com.zh.smallvideo.util.*;
import org.junit.platform.commons.util.StringUtils;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.regex.Pattern;

@Service
public class StageServiceImpl implements StageService {

    @Value("${uploadPath}")
    private String uploadPath;

    @Autowired
    private StageMapper stageMapper;

    @Autowired
    private UserInfoService userInfoService;

    @Autowired
    private ExcelExportWrapper exportWrapper;

    @Autowired
    private FileService fileService;

    @Autowired
    private DictService dictService;


    @Override
    public Map<String, Object> findListByCondition(int pageIndex, int pageSize, String field, String value, StageParam stageParam, boolean all) {
        List<StageModel> list;
        int count = 0;
        if (!StringUtils.isBlank(field) && !StringUtils.isBlank(value)) {
            list = stageMapper.findAllByStatus(all);
        } else {
            if (!all) {
                stageParam.setStatus("stage_status_1");
            }
            list = stageMapper.findListByCondition(pageIndex, pageSize, stageParam);
            count = stageMapper.findCountByCondition(stageParam);
        }
        List<StageModel> filterList = new ArrayList<>();
        for (StageModel model : list) {
            String statusName = model.getStatusName();
            String sourceName = model.getSourceName();
            String classifyName = model.getClassifyName();
            String name = model.getName();
            if (!StringUtils.isBlank(field)) {
                if (!StringUtils.isBlank(value)) {
                    if ("source".equals(field) && sourceName != null && sourceName.contains(value)) {
                        filterList.add(model);
                    } else if ("classify".equals(field) && classifyName != null && classifyName.contains(value)) {
                        filterList.add(model);
                    } else if ("name".equals(field) && name != null && name.contains(value)) {
                        filterList.add(model);
                    } else if ("status".equals(field) && statusName != null && statusName.contains(value)) {
                        filterList.add(model);
                    }
                } else {
                    filterList.add(model);
                }
            }
            List<FileData> fileData = fileService.findFileListByRelateId(String.valueOf(model.getId()));
            model.setFileIds(fileData);
        }
        if (!StringUtils.isBlank(field) && !StringUtils.isBlank(value)) {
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
    public void add(StageModel stageModel) {
        boolean flag = "yes".equalsIgnoreCase(stageModel.getBatchFlag());
        int count = flag ? stageModel.getCount() : 1;
        if (count > 0) {
            //批量处理图片
            List<FileData> fileIds = stageModel.getFileIds();
            List<StageModel> list = new ArrayList<>();
            List<FileData> files = new ArrayList<>();
            FileData fileData;
            FileData newFile;
            for (int i = 0; i < count; i++) {
                StageModel model = new StageModel();
                BeanUtils.copyProperties(stageModel, model);
                String uuid = IdUtils.getUUID();
                model.setId(uuid);
                list.add(model);
                if (fileIds != null && fileIds.size() > 0) {
                    if (i == 0) {
                        fileService.updateRelateId(uuid, fileIds);
                    } else {
                        fileData = fileIds.get(0);
                        newFile = new FileData(uuid, fileData.getName(), fileData.getPath(), uuid);
                        files.add(newFile);
                    }
                }
            }
            if (list.size() > 0) {
                stageMapper.batchInsert(list);
            }
            if (files.size() > 0) {
                fileService.batchInsert(files);
            }

        }

    }

    @Override
    public void export(ExportParam exportParam, HttpServletResponse response) {
        String fileName = exportParam.getFileName();
        SearchParam searchParam = exportParam.getParam();
        String field = searchParam.getField();
        String value = searchParam.getValue();
        StageParam stageParam = exportParam.getStage();
        List<StageExport> list = stageMapper.findExportData(stageParam);
        List<StageExport> filterList = new ArrayList<>();
        for (StageExport model : list) {
            String statusName = model.getStatusName();
            String sourceName = model.getSourceName();
            String classifyName = model.getClassifyName();
            String name = model.getName();
            if (!StringUtils.isBlank(field)) {
                if (!StringUtils.isBlank(value)) {
                    if ("source".equals(field) && sourceName != null && sourceName.contains(value)) {
                        filterList.add(model);
                    } else if ("classify".equals(field) && classifyName != null && classifyName.contains(value)) {
                        filterList.add(model);
                    } else if ("name".equals(field) && name != null && name.contains(value)) {
                        filterList.add(model);
                    } else if ("status".equals(field) && statusName != null && statusName.contains(value)) {
                        filterList.add(model);
                    }
                } else {
                    filterList.add(model);
                }
            }
        }
        if (!StringUtils.isBlank(field) && !StringUtils.isBlank(value)) {
            list = filterList;
        }
        exportWrapper.exportExcel(fileName.substring(0, fileName.lastIndexOf(".")), ExportTableEnum.stage.nameZh, ExportConstant.STAGE_EXPORT_HEADER, list, response, ExcelExport.EXCEL_FILE_2007);

    }

    @Override
    public Map<String, Object> findSelectItems(String company) {
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<UserInfo> applyOption = userInfoService.findUsersByClassify(company, Arrays.asList(ClassifyEnum.design.index, ClassifyEnum.product.index, ClassifyEnum.tongchou.index));
        List<UserInfo> confirmOption = userInfoService.findUsersByClassify(company, Collections.singletonList(ClassifyEnum.tongchou.index));
        List<Dict> sourceOption = dictService.findDictByParent("stage_source");
        List<Dict> classifyOption = dictService.findDictByParent("stage_classify");
        List<Dict> statusOption = dictService.findDictByParent("stage_status");
        map.put("applyOption", applyOption);
        map.put("sourceOption", sourceOption);
        map.put("classifyOption", classifyOption);
        map.put("confirmOption", confirmOption);
        map.put("statusOption", statusOption);
        return map;
    }

    @Override
    public void deleteById(String id) {
        stageMapper.deleteById(id);
        fileService.deleteByRelateId(String.valueOf(id), "stage");
    }

    @Override
    public void update(StageModel stageModel) {
        stageMapper.updateById(stageModel);
        List<FileData> files = stageModel.getFileIds();
        if (files != null && files.size() > 0) {
            fileService.updateRelateId(stageModel.getId(), files);
        }

    }

    @Override
    public Map<String, Object> checkExcel(String company, Map<String, List<Map<String, String>>> sheetList) {
        Map<String, Object> result = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<Map<String, String>> excelList = sheetList.get(ExportTableEnum.stage.nameZh);
        if (excelList == null || excelList.size() == 0) {
            result.put("flag", false);
            result.put("error", "文件内容为空或导入的模板不正确");
            result.put("list", null);
            return result;
        }
        List<UserInfo> applyOption = userInfoService.findUsersByClassify(company, Arrays.asList(ClassifyEnum.design.index, ClassifyEnum.product.index, ClassifyEnum.tongchou.index));
        List<UserInfo> confirmOption = userInfoService.findUsersByClassify(company, Collections.singletonList(ClassifyEnum.tongchou.index));
        List<Dict> sourceOption = dictService.findDictByParent("stage_source");
        List<Dict> classifyOption = dictService.findDictByParent("stage_classify");
        List<Dict> statusOption = dictService.findDictByParent("stage_status");
        Map<String, String> applyMap = convertToUserMap(applyOption);
        Map<String, String> confirmMap = convertToUserMap(confirmOption);
        Map<String, String> sourceMap = convertToDictMap(sourceOption);
        Map<String, String> classifyMap = convertToDictMap(classifyOption);
        Map<String, String> statusMap = convertToDictMap(statusOption);
        Pattern pattern = Pattern.compile("^(([1-9]\\d*)|(0))(\\.\\d{1,4})?$");
        StringBuffer error = new StringBuffer();
        List<StageModel> list = new ArrayList<>();
        StringBuilder msg;
        String now = DateUtils.parseDateToString(new Date(), "yyyy-MM-dd");
        List<Dict> nameList;
        StageModel stageModel;
        for (int i = 0; i < excelList.size(); i++) {
            msg = new StringBuilder();
            String sourceName = excelList.get(i).get("采购渠道");
            String classifyName = excelList.get(i).get("道具类型");
            String name = excelList.get(i).get("名称");
            String applyPersonName = excelList.get(i).get("需求发起人");
            String confirmPersonName = excelList.get(i).get("责任人");
            String inTime = excelList.get(i).get("入库时间");
            String priceStr = excelList.get(i).get("采购价格");
            String statusName = excelList.get(i).get("状态");
            String demo = excelList.get(i).get("备注");
            String address = excelList.get(i).get("所在地");
            demo = StringUtils.isBlank(demo) ? "" : demo.trim();
            String applyPerson = "";
            String source = "";
            if (StringUtils.isBlank(sourceName)) {
                msg.append("采购渠道为空&nbsp;");
            } else {
                if (!sourceMap.containsKey(sourceName)) {
                    msg.append("采购渠道不存在&nbsp;");
                } else {
                    source = sourceMap.get(sourceName);
                }
            }
            String classify = "";
            String nameId = "";
            if (StringUtils.isBlank(classifyName)) {
                msg.append("道具类型为空&nbsp;");
            } else {
                if (!classifyMap.containsKey(classifyName)) {
                    msg.append("道具类型不存在&nbsp;");
                } else {
                    classify = classifyMap.get(classifyName);
                    nameList = dictService.findDictByParent(classify);
                    Map<String, String> nameMap = convertToDictMap(nameList);
                    if (StringUtils.isBlank(name)) {
                        msg.append("名称为空&nbsp;");
                    } else {
                        if (!nameMap.containsKey(name)) {
                            msg.append("名称不存在&nbsp;");
                        } else {
                            nameId = nameMap.get(name);
                        }
                    }
                }
            }
            if (!StringUtils.isBlank(applyPersonName)) {
                if (!applyMap.containsKey(applyPersonName)) {
                    msg.append("需求提出人不存在&nbsp;");
                } else {
                    applyPerson = applyMap.get(applyPersonName);
                }
            }
            String confirmPerson = "";
            if (!StringUtils.isBlank(confirmPersonName)) {
                if (!confirmMap.containsKey(confirmPersonName)) {
                    msg.append("责任人不存在&nbsp;");
                } else {
                    confirmPerson = applyMap.get(confirmPersonName);
                }
            }
            inTime = StringUtils.isBlank(inTime) ? "" : inTime.trim();
            if (StringUtils.isBlank(inTime)) {
                inTime = now;
            } else {
                if (!checkDateFormat(inTime)) {
                    msg.append("入库时间必须填入正确的日期&nbsp;");
                }
            }
            String status = "";
            if (!StringUtils.isBlank(statusName)) {
                if (!statusMap.containsKey(statusName)) {
                    msg.append("状态不存在&nbsp;");
                } else {
                    status = statusMap.get(statusName);
                }
            }
            float price = 0;
            if (!StringUtils.isBlank(priceStr)) {
                if (!pattern.matcher(priceStr).matches()) {
                    msg.append("采购价格不是数字格式&nbsp;");
                } else {
                    price = Float.parseFloat(priceStr);
                }
            }
            if (msg.length() > 0) {
                String tip = msg.toString();
                String suffix = "&nbsp;";
                if (tip.endsWith(suffix)) {
                    tip = tip.substring(0, tip.length() - suffix.length());
                }
                error.append("第").append(i + 3).append("行:").append(tip).append("<br>");
            } else {
                stageModel = new StageModel();
                stageModel.setId(IdUtils.getUUID());
                stageModel.setSource(source);
                stageModel.setClassify(classify);
                stageModel.setNameId(nameId);
                stageModel.setApplyPerson(applyPerson);
                stageModel.setInTime(inTime);
                stageModel.setConfirmPerson(confirmPerson);
                stageModel.setPrice(price);
                stageModel.setStatus(status);
                stageModel.setDemo(demo);
                stageModel.setAddress(address);
                list.add(stageModel);
            }
        }
        result.put("flag", list.size() > 0);
        result.put("error", error);
        result.put("list", list);
        result.put("failed", excelList.size() - list.size());
        return result;
    }

    @Override
    public void downloadWithSelection(HttpServletRequest request, HttpServletResponse response) {
        Map<String, List<String>> casMap = getClassifyMap();
        List<Map<String, List<String>>> cascads = new ArrayList<>();
        cascads.add(casMap);
        List<UserInfo> applyOption = userInfoService.findUsersByClassify("", Arrays.asList(ClassifyEnum.design.index, ClassifyEnum.product.index, ClassifyEnum.tongchou.index));
        List<UserInfo> confirmOption = userInfoService.findUsersByClassify("", Collections.singletonList(ClassifyEnum.tongchou.index));
        String[] str3 = converToPersonArray(applyOption);
        String[] str4 = converToPersonArray(confirmOption);
        List<String> sourceList = dictService.findDictStrByParent("stage_source");
        String[] str1 = sourceList.toArray(new String[0]);
        String[] str2 = casMap.keySet().toArray(new String[0]);
        List<String> statusList = dictService.findDictStrByParent("stage_status");
        String[] str5 = statusList.toArray(new String[0]);
        //下拉框数据
        ArrayList<String[]> downDatas = new ArrayList<>();
        Collections.addAll(downDatas, str1, str2, str3, str4, str5);
        String[] downRows = {"0", "1", "4", "6", "8"};
        String[] keyNums = {"1"};
        String[] valNums = {"2"};

        String filePath = uploadPath + "/template/" + ExportConstant.STAGE_FILENAME;
        String desc = "填表说明：\n采购渠道、道具类型、名称、价格为必填项;\n需求发起人和责任人请填写用户姓名;\n入库时间格式为yyyy/MM/dd格式，比如2012/10/10;\n所在地填写格式为省份;市，比如：湖北;武汉";
        char[] keyIndexArr = new char[]{'B'};
        ExcelTemplate.createExcelTemplateWithCascade(filePath, ExportTableEnum.stage.nameZh, ExportConstant.STAGE_EXPORT_HEADER, desc, downDatas, downRows, keyNums, valNums, cascads, keyIndexArr);
        ExcelTemplate.getExcel(filePath, ExportConstant.STAGE_FILENAME, response, request);
    }

    private String[] converToPersonArray(List<UserInfo> applyOption) {
        Set<String> set = new HashSet<>();
        for (UserInfo userInfo : applyOption) {
            set.add(userInfo.getName());
        }
        return set.toArray(new String[0]);
    }

    private Map<String, List<String>> getClassifyMap() {
        Map<String, List<String>> result = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<Dict> parents = dictService.findDictByParent("stage_classify");
        for (Dict dict : parents) {
            String parentName = dict.getName();
            List<String> children = dictService.findDictStrByParent(dict.getId());
            result.put(parentName, children);
        }
        return result;
    }

    private Map<String, String> convertToDictMap(List<Dict> dictList) {
        Map<String, String> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        for (Dict dict : dictList) {
            map.put(dict.getName(), dict.getId());
        }
        return map;
    }

    private boolean checkDateFormat(String applyTime) {
        if (!StringUtils.isBlank(applyTime)) {
            SimpleDateFormat simpleDateFormat = new SimpleDateFormat("yyyy-MM-dd");
            try {
                simpleDateFormat.parse(applyTime);
            } catch (Exception e) {
                return false;
            }
        }
        return true;

    }

    private Map<String, String> convertToUserMap(List<UserInfo> users) {
        Map<String, String> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        for (UserInfo userInfo : users) {
            map.put(userInfo.getName(), userInfo.getId());
        }
        return map;
    }

    @Override
    public void importData(List<StageModel> stageModels) {
        stageMapper.batchInsert(stageModels);
    }

}
