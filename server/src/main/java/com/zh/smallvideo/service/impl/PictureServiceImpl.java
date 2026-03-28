package com.zh.smallvideo.service.impl;

import com.zh.smallvideo.common.*;
import com.zh.smallvideo.entity.*;
import com.zh.smallvideo.mapper.PictureMapper;
import com.zh.smallvideo.service.*;
import com.zh.smallvideo.util.ExcelExport;
import com.zh.smallvideo.util.ExcelExportWrapper;
import com.zh.smallvideo.util.ExcelTemplate;
import org.junit.platform.commons.util.StringUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.ObjectUtils;

import javax.servlet.http.HttpServletRequest;
import javax.servlet.http.HttpServletResponse;
import java.text.SimpleDateFormat;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class PictureServiceImpl implements PictureService {

    private static final Logger logger = LoggerFactory.getLogger(PictureServiceImpl.class);

    @Value("${uploadPath}")
    private String uploadPath;

    @Autowired
    private PictureMapper pictureMapper;

    @Autowired
    private UserInfoService userInfoService;

    @Autowired
    private CustomerService customerService;

    @Autowired
    private ExcelExportWrapper exportWrapper;

    @Autowired
    private FileService fileService;

    @Autowired
    private DepartmentService departmentService;

    @Autowired
    private ChannelService channelService;


    @Override
    public Map<String, Object> findListByCondition(int pageIndex, int pageSize, String field, String value, String departId, VideoParam videoParam, String classify, String userId) {
        logger.info("参数：pageIndex-{},pageSize-{},field-{},value-{},departId-{},videoParam-{},classify-{},userId-{}", pageIndex, pageSize, field, value, departId, videoParam, classify, userId);
        if (StringUtils.isNotBlank(field) && StringUtils.isNotBlank(value)) {
            switch (field) {
                case "productGroup":
                    field = "g.name";
                    break;
                case "productPerson":
                    field = "f.name";
                    break;
                case "simpleName":
                    field = "h.name";
                    break;
                case "statusName":
                    field = "a.status";
                    if ("已完成".equals(value)) {
                        value = "a.status=1";
                    } else if ("未完成".equals(value)) {
                        value = "a.status=0";
                    } else {
                        value = "a.status not in (0, 1)";
                    }
                    break;
                default:
                    break;
            }
        }
        logger.info("参数：field-{},value-{}", field, value);
        List<PictureModel> list = pictureMapper.findListByCondition(pageIndex, pageSize, field, value, departId, videoParam, classify, userId);
        int count = pictureMapper.findCountByCondition(field, value, departId, videoParam, classify, userId);
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        map.put("list", list);
        map.put("totalCount", count);
        return map;
    }

    @Override
    public void add(PictureBase pictureBase) {
        int count = pictureBase.getCount();
        int id = pictureMapper.selectNextId();
        Integer start = producePicNo();
        Date date = new Date();
        SimpleDateFormat dateFormat = new SimpleDateFormat("yyMM");
        String month = dateFormat.format(date);
        List<PictureModel> result = new ArrayList<>();
        PictureModel pictureModel;
        for (int i = 0; i < count; i++) {
            pictureModel = new PictureModel();
            pictureModel.setId(id);
            String num = "P" + month + String.format("%05d", start);
            pictureModel.setPicNum(num);
            pictureModel.setProductPerson(pictureBase.getProductPerson());
            pictureModel.setStatus(0);
            start++;
            id++;
            result.add(pictureModel);
        }
        pictureMapper.batchInsert(result);

    }


    @Override
    public Map<String, Object> findSelectItems(String company) {
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<UserInfo> applyOption = userInfoService.findUsersByClassify("", Arrays.asList(ClassifyEnum.sale.index, ClassifyEnum.youhua.index));
        Map<String, List<Channel>> channelMap = channelService.getChannelMapList();
        map.put("mediaOption", channelMap.keySet());
        map.put("lineOption", channelMap);
        List<Customer> customerOption = customerService.findCustomerByCompany(company);
        map.put("customerOption", customerOption);
        map.put("applyOption", applyOption);
        return map;
    }

    @Override
    public void update(PictureModel pictureModel) {
        pictureMapper.batchUpdate(pictureModel, pictureModel.getSelectData());
        List<FileData> files = pictureModel.getFileIds();
        if (files != null && files.size() > 0) {
            fileService.updateRelateId(String.valueOf(pictureModel.getId()), files);
        }
    }

    @Override
    public void deleteById(Integer id) {
        pictureMapper.deleteById(id);
        fileService.deleteByRelateId(String.valueOf(id), "picture");
    }

    @Override
    public void downloadWithSelection(HttpServletRequest request, HttpServletResponse response) {
        //渠道级联数据
        Map<String, List<String>> channelMap = channelService.getChannelStringListMap();
        //产出组及人员级联
        Map<String, List<String>> userMap = customerService.findGroupPersonMap(ClassifyEnum.design.index);
        List<Map<String, List<String>>> cascads = new ArrayList<>();
        cascads.add(channelMap);
        cascads.add(userMap);

        //需求提出人
        String[] applyArr = userInfoService.findUsersByClassify("", Arrays.asList(ClassifyEnum.sale.index, ClassifyEnum.youhua.index)).stream().map(UserInfo::getName).distinct().toArray(String[]::new);
        //客户唯一编码
        String[] codeArr = customerService.findCustomerByCompany("").stream().map(Customer::getCode).distinct().toArray(String[]::new);
        //媒体简称
        String[] mediaArr = channelMap.keySet().toArray(new String[0]);
        //产出组
        String[] producerArr = userMap.keySet().toArray(new String[0]);
        //完成状态
        String[] statusArr = new String[]{"未完成", "已完成"};
        //下拉框数据
        ArrayList<String[]> downDatas = new ArrayList();
        Collections.addAll(downDatas, applyArr, codeArr, mediaArr, producerArr, statusArr);
        String[] downRows = {"0", "3", "4", "6", "8"};
        String filePath = uploadPath + "/template/" + ExportConstant.PICTURE_FILENAME;
        String desc = "填表说明：\n需求提出人、需求提出时间、需求完成时间、客户唯一编码、媒体简称、媒体采购产品、图片产出组、图片制作人为必填;\n" +
                "需求提出时间和完成时间需填写正确的日期格式,如2021/01/01;";
        //"需求提出人","需求提出时间","需求完成时间","客户唯一編碼","媒体简称","媒体采购产品","图片产出组","图片制作人","完成状态"
        String[] keyNums = {"4", "6"};
        String[] valNums = {"5", "7"};
        char[] keyIndexArr = new char[]{'E', 'G'};
        ExcelTemplate.createExcelTemplateWithCascade(filePath, ExportTableEnum.picture.nameZh, ExportConstant.PICTURE_IMPORT_HEADER, desc, downDatas, downRows, keyNums, valNums, cascads, keyIndexArr);
        ExcelTemplate.getExcel(filePath, ExportConstant.PICTURE_FILENAME, response, request);
    }


    @Override
    public void export(String departId, ExportParam exportParam, HttpServletResponse response, String classify, String userId) {
        String fileName = exportParam.getFileName();
        SearchParam searchParam = exportParam.getParam();
        String field = searchParam.getField();
        String value = searchParam.getValue();
        VideoParam videoParam = exportParam.getVideo();
        if (StringUtils.isNotBlank(field) && StringUtils.isNotBlank(value)) {
            switch (field) {
                case "productGroup":
                    field = "g.name";
                    break;
                case "productPerson":
                    field = "f.name";
                    break;
                case "simpleName":
                    field = "h.name";
                    break;
                case "statusName":
                    field = "a.status";
                    if ("已完成".equals(value)) {
                        value = "a.status=1";
                    } else if ("未完成".equals(value)) {
                        value = "a.status=0";
                    } else {
                        value = "a.status not in (0, 1)";
                    }
                    break;
                default:
                    break;
            }
        }
        int count = pictureMapper.findCountByCondition(field, value, departId, videoParam, classify, userId);
        int totalPage = (count - 1) / 10000 + 1;
        List<PictureExport> list = new ArrayList<>();
        for (int i = 1; i <= totalPage; i++) {
            logger.error("开始导出数据的第{}次查询:", i);
            List<PictureExport> temp = pictureMapper.findExportData(i, field, value, departId, videoParam, classify, userId);
            list.addAll(temp);
        }
        logger.error("查询完毕，总条数:{}", count);
        exportWrapper.exportExcel(fileName.substring(0, fileName.lastIndexOf(".")), ExportTableEnum.picture.nameZh, ExportConstant.PICTURE_EXPORT_HEADER, list, response, ExcelExport.EXCEL_FILE_2007);
    }

    @Override
    public Map<String, Object> checkExcel(Map<String, List<Map<String, String>>> sheetList, String company) {
        Map<String, Object> result = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<Map<String, String>> excelList = sheetList.get(ExportTableEnum.picture.nameZh);
        if (excelList == null || excelList.size() == 0) {
            result.put("flag", false);
            result.put("error", "文件内容为空或导入的模板不正确");
            result.put("list", null);
            return result;
        }
        Map<String, List<Channel>> channelMap = channelService.getChannelMapList();
        List<UserInfo> applyUsers = userInfoService.findUsersByClassify("", Arrays.asList(ClassifyEnum.sale.index, ClassifyEnum.youhua.index));
        Map<String, String> applyUserMap = convertToUserMap(applyUsers);
        List<Department> productGroup = departmentService.findByCompanyAndClassify(company, ClassifyEnum.design.index);
        Map<String, String> productMap = productGroup.stream().collect(Collectors.toMap(Department::getName, Department::getId, (key1, key2) -> key2));

        StringBuffer error = new StringBuffer();
        List<PictureModel> list = new ArrayList<>();
        Integer seq = pictureMapper.selectNextId();
        seq = seq == null ? 1 : seq;
        int start = producePicNo();
        Date date = new Date();
        SimpleDateFormat dateFormat = new SimpleDateFormat("yyMM");
        String month = dateFormat.format(date);
        List<Customer> customerList = customerService.findCustomerByCompany("");
        Map<String, String> customerSet = new HashMap<>();
        for (Customer customer : customerList) {
            customerSet.put(customer.getCode(), customer.getId());
        }
        for (int i = 0; i < excelList.size(); i++) {
            StringBuilder msg = new StringBuilder();
            String applyPersonName = excelList.get(i).get("需求提出人");
            String applyPerson = "";
            if (!StringUtils.isBlank(applyPersonName)) {
                if (!applyUserMap.containsKey(applyPersonName)) {
                    msg.append("需求提出人不存在&nbsp;");
                } else {
                    applyPerson = applyUserMap.get(applyPersonName);
                }
            } else {
                msg.append("需求提出人为空&nbsp;");
            }
            String productGroupName = excelList.get(i).get("图片产出组");
            productGroupName = StringUtils.isBlank(productGroupName) ? "" : productGroupName.trim();
            String productPerson = "";
            if (!StringUtils.isBlank(productGroupName)) {
                if (productGroupName.indexOf("_") == 0 && Character.isDigit(productGroupName.charAt(1))) {
                    productGroupName = productGroupName.substring(1);
                }
                productGroupName = productGroupName.replaceAll("_", "-");
                if (!productMap.containsKey(productGroupName)) {
                    msg.append("图片产出组不存在&nbsp;");
                } else {
                    String productGroupId = productMap.get(productGroupName);
                    List<UserInfo> productUsers = userInfoService.findUsersByDepartAndClassify(productGroupId, ClassifyEnum.design.index);
                    Map<String, String> productUserMap = convertToUserMap(productUsers);
                    String productPersonName = excelList.get(i).get("图片制作人");
                    productPersonName = StringUtils.isBlank(productPersonName) ? "" : productPersonName.trim();
                    if (!StringUtils.isBlank(productPersonName)) {
                        if (!productUserMap.containsKey(productPersonName)) {
                            msg.append("图片制作人不存在&nbsp;");
                        } else {
                            productPerson = productUserMap.get(productPersonName);
                        }
                    } else {
                        msg.append("图片制作人不能为空&nbsp;");
                    }
                }
            } else {
                msg.append("图片产出组为空&nbsp;");
            }

            String applyTime = excelList.get(i).get("需求提出时间");
            String publishTime = excelList.get(i).get("需求完成时间");
            if (StringUtils.isBlank(applyTime) || checkDateFormat(applyTime)) {
                msg.append("需求提出时间必须填入正确的日期&nbsp;");
            }
            if (StringUtils.isBlank(publishTime) || checkDateFormat(publishTime)) {
                msg.append("需求完成时间必须填入正确的日期&nbsp;");
            }
            String customerCode = excelList.get(i).get("客户唯一编码");
            String customerId = "";
            if (!StringUtils.isBlank(customerCode)) {
                if (!customerSet.containsKey(customerCode)) {
                    msg.append("客户唯一编码不存在&nbsp;");
                } else {
                    customerId = customerSet.get(customerCode);
                }
            } else {
                msg.append("客户唯一编码为空&nbsp;");
            }
            String channel = excelList.get(i).get("媒体简称");
            String lineName = excelList.get(i).get("媒体采购产品");
            String channelId = "";
            if (!StringUtils.isBlank(channel)) {
                if (channel.indexOf("_") == 0 && Character.isDigit(channel.charAt(1))) {
                    channel = channel.substring(1);
                }
                channel = channel.replaceAll("_", "-");
                if (!channelMap.containsKey(channel)) {
                    msg.append("媒体简称不存在&nbsp;");
                } else {
                    if (!StringUtils.isBlank(lineName)) {
                        List<Channel> channels1 = channelMap.get(channel);
                        if (!ObjectUtils.isEmpty(channels1)) {
                            Map<String, String> cmap = channels1.stream().collect(Collectors.toMap(Channel::getLineName, Channel::getId));
                            if (!cmap.containsKey(lineName)) {
                                msg.append("媒体采购产品不存在&nbsp;");
                            } else {
                                channelId = cmap.get(lineName);
                            }
                        } else {
                            msg.append("媒体采购产品不存在&nbsp;");
                        }
                    } else {
                        msg.append("媒体采购产品为空&nbsp;");
                    }
                }
            }
            String statusName = excelList.get(i).get("完成状态");
            int status = "已完成".equals(statusName) ? 1 : 0;
            if (msg.length() > 0) {
                String tip = msg.toString();
                String suffix = "&nbsp;";
                if (tip.endsWith(suffix)) {
                    tip = tip.substring(0, tip.length() - suffix.length());
                }
                error.append("第").append(i + 3).append("行:").append(tip).append("<br>");
            } else {
                PictureModel pictureModel = new PictureModel();
                pictureModel.setProductPerson(productPerson);
                pictureModel.setStatus(status);
                pictureModel.setPublishTime(publishTime);
                pictureModel.setApplyTime(applyTime);
                pictureModel.setApplyPerson(applyPerson);
                pictureModel.setChannelId(channelId);
                pictureModel.setCustomerId(customerId);
                String picNum = "P" + month + String.format("%05d", start);
                pictureModel.setPicNum(picNum);
                pictureModel.setId(seq);
                pictureModel.setCustomerId(customerId);
                pictureModel.setMediaName(channel);
                seq++;
                start++;
                list.add(pictureModel);
            }

        }
        logger.error(error.toString());
        result.put("flag", list.size() > 0);
        result.put("error", error);
        result.put("list", list);
        result.put("failed", excelList.size() - list.size());
        return result;
    }


    private boolean checkDateFormat(String applyTime) {
        if (!StringUtils.isBlank(applyTime)) {
            SimpleDateFormat simpleDateFormat = new SimpleDateFormat("yyyy-MM-dd");
            try {
                simpleDateFormat.parse(applyTime);
            } catch (Exception e) {
                return true;
            }
        }
        return false;

    }


    private Map<String, String> convertToUserMap(List<UserInfo> users) {
        Map<String, String> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        for (UserInfo userInfo : users) {
            map.put(userInfo.getName(), userInfo.getId());
        }
        return map;
    }

    @Override
    public void importData(List<PictureModel> pictureModels) {
        pictureMapper.batchImport(pictureModels);
    }

    @Override
    public Map<String, Object> findSelectItems1(String company) {
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<UserInfo> applyOption = userInfoService.findUsersByClassify("", Arrays.asList(ClassifyEnum.sale.index, ClassifyEnum.youhua.index));
        map.put("applyOption", applyOption);
        List<Customer> customerOption = customerService.findCustomerByCompany(company);
        map.put("customerOption", customerOption);
        List<Department> productGroup = departmentService.findByCompanyAndClassify(company, ClassifyEnum.design.index);
        map.put("productGroupOption", productGroup);
        return map;
    }

    private Integer producePicNo() {
        Date date = new Date();
        SimpleDateFormat dateFormat = new SimpleDateFormat("yyMM");
        String month = dateFormat.format(date);
        String prefix = "P" + month;
        List<String> picNums = pictureMapper.selectPicNums(prefix + "%");
        int newNum = 1;
        if (picNums != null && picNums.size() > 0) {
            String num = picNums.get(0);
            newNum = Integer.parseInt(num) + 1;
        }
        return newNum;
    }

}
