package com.zh.smallvideo.service.impl;

import com.zh.smallvideo.common.*;
import com.zh.smallvideo.entity.*;
import com.zh.smallvideo.mapper.VideoMapper;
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
public class VideoServiceImpl implements VideoService {

    private static final Logger logger = LoggerFactory.getLogger(VideoServiceImpl.class);

    @Value("${uploadPath}")
    private String uploadPath;

    @Autowired
    private VideoMapper videoMapper;


    @Autowired
    private UserInfoService userInfoService;

    @Autowired
    private CustomerService customerService;

    @Autowired
    private ExcelExportWrapper exportWrapper;

    @Autowired
    private DictService dictService;

    @Autowired
    private FileService fileService;

    @Autowired
    private DepartmentService departmentService;

    @Autowired
    private ChannelService channelService;

    @Override
    public Map<String, Object> findListByCondition(int pageIndex, int pageSize, String field, String value, String departId, VideoParam videoParam, String classify, String userId) {
        if (StringUtils.isNotBlank(field) && StringUtils.isNotBlank(value)) {
            switch (field) {
                case "productGroup":
                    field = "g.name";
                    break;
                case "productPerson":
                    field = "f.name";
                    break;
                case "simpleName":
                    field = "o.name";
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
                case "commentName":
                    field = "k.name";
                    break;
                default:
                    break;
            }
        }
        List<VideoModel> list = videoMapper.findListByCondition(pageIndex, pageSize, field, value, departId, videoParam, classify, userId);
        int count = videoMapper.findCountByCondition(field, value, departId, videoParam, classify, userId);
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        map.put("list", list);
        map.put("totalCount", count);
        return map;
    }


    @Override
    public void add(VideoBase videoBase) {
        int count = videoBase.getCount();
        List<VideoModel> result = new ArrayList<>();
        Integer start = produceVideoNum();
        int id = videoMapper.selectNextId();
        Date date = new Date();
        SimpleDateFormat dateFormat = new SimpleDateFormat("yyMM");
        String month = dateFormat.format(date);
        VideoModel videoModel;
        for (int i = 0; i < count; i++) {
            videoModel = new VideoModel();
            String num = "V" + month + String.format("%05d", start);
            videoModel.setId(id);
            videoModel.setVideoNum(num);
            videoModel.setProductPerson(videoBase.getProductPerson());
            videoModel.setStatus(0);
            start++;
            id++;
            result.add(videoModel);
        }
        videoMapper.batchInsert(result);
    }

    @Override
    public Map<String, Object> findSelectItems(String company, String depart) {
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<UserInfo> applyOption = userInfoService.findUsersByClassify("", Arrays.asList(ClassifyEnum.sale.index, ClassifyEnum.youhua.index));
        List<UserInfo> photoOption = userInfoService.findUsersByClassify("", Collections.singletonList(ClassifyEnum.product.index));
        List<UserInfo> directorOption = userInfoService.findUsersByClassify("", Arrays.asList(ClassifyEnum.product.index, ClassifyEnum.design.index));
        List<Customer> customerOption = customerService.findCustomerByCompany(company);
        List<Dict> videoTypeOption = dictService.findDictByParent("video_videotype");
        List<Dict> commentOption = dictService.findDictByParent("video_actcomment");
        map.put("applyOption", applyOption);
        map.put("directorOption", directorOption);
        map.put("photoOption", photoOption);
        map.put("customerOption", customerOption);
        map.put("videoTypeOption", videoTypeOption);
        map.put("commentOption", commentOption);
        Map<String, List<Channel>> channelMap = channelService.getChannelMapList();
        map.put("mediaOption", channelMap.keySet());
        map.put("lineOption", channelMap);
        return map;
    }

    @Override
    public Map<String, Object> findSelectItems1(String company) {
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<UserInfo> applyOption = userInfoService.findUsersByClassify("", Arrays.asList(ClassifyEnum.sale.index, ClassifyEnum.youhua.index));
        map.put("applyOption", applyOption);
        List<Customer> customerOption = customerService.findCustomerByCompany(company);
        map.put("customerOption", customerOption);
        List<Dict> commentOption = dictService.findDictByParent("video_actcomment");
        map.put("commentOption", commentOption);
        List<Department> productGroup = departmentService.findByCompanyAndClassify(company, ClassifyEnum.product.index);
        map.put("productGroupOption", productGroup);
        return map;
    }

    @Override
    public void update(VideoModel videoModel) {
        videoMapper.batchUpdate(videoModel, videoModel.getSelectData());
        List<FileData> files = videoModel.getFileIds();
        if (files != null && files.size() > 0) {
            fileService.updateRelateId(String.valueOf(videoModel.getId()), files);
        }
    }

    @Override
    public void deleteById(Integer id) {
        videoMapper.deleteById(id);
        fileService.deleteByRelateId(String.valueOf(id), "video");
    }

    @Override
    public void downloadWithSelection(HttpServletRequest request, HttpServletResponse response) {
        //渠道级联数据
        Map<String, List<String>> channelMap = channelService.getChannelStringListMap();
        //产出组及人员级联
        Map<String, List<String>> userMap = customerService.findGroupPersonMap(ClassifyEnum.product.index);
        List<Map<String, List<String>>> cascads = new ArrayList<>();
        cascads.add(channelMap);
        cascads.add(userMap);

        //需求提出人
        String[] applyArr = userInfoService.findUsersByClassify("", Arrays.asList(ClassifyEnum.sale.index, ClassifyEnum.youhua.index)).stream().map(UserInfo::getName).distinct().toArray(String[]::new);
        String[] codeArr = customerService.findCustomerByCompany("").stream().map(Customer::getCode).distinct().toArray(String[]::new);
        String[] mediaArr = channelMap.keySet().toArray(new String[0]);
        //视频类型
        String[] typeArr = dictService.findDictStrByParent("video_videotype").toArray(new String[0]);
        //产出组
        String[] groupArr = userMap.keySet().toArray(new String[0]);
        //摄像
        String[] photoArr = userInfoService.findUsersByClassify("", Collections.singletonList(ClassifyEnum.product.index)).stream().map(UserInfo::getName).distinct().toArray(String[]::new);
        //编导
        String[] dirArr = userInfoService.findUsersByClassify("", Arrays.asList(ClassifyEnum.product.index, ClassifyEnum.design.index)).stream().map(UserInfo::getName).distinct().toArray(String[]::new);
        //状态
        String[] statusArr = new String[]{"未完成", "已完成"};
        //下拉框数据
        ArrayList<String[]> downDatas = new ArrayList<>();
        Collections.addAll(downDatas, applyArr, codeArr, mediaArr, typeArr, groupArr, dirArr, photoArr, statusArr);
        String[] downRows = {"0", "3", "4", "6", "7", "9", "10", "11"};
        String filePath = uploadPath + "/template/" + ExportConstant.VIDEO_FILENAME;
        String desc = "填表说明：\n需求提出人、需求提出时间、需求完成时间、客户唯一编码、媒体简称,媒体采购产品,视频类型、产出组、剪辑为必填;需求提出时间和完成时间需填写正确的日期格式,如2021/01/01;";
        //"需求提出人","需求提出时间","需求完成时间","客户唯一编码","媒体简称","媒体采购产品","视频类型","产出组","剪辑人","编导","摄像","完成状态"
        String[] keyNums = {"4", "7"};
        String[] valNums = {"5", "8"};
        char[] keyIndexArr = new char[]{'E', 'H'};
        ExcelTemplate.createExcelTemplateWithCascade(filePath, ExportTableEnum.video.nameZh, ExportConstant.VIDEO_IMPORT_HEADER, desc, downDatas, downRows, keyNums, valNums, cascads, keyIndexArr);
        ExcelTemplate.getExcel(filePath, ExportConstant.VIDEO_FILENAME, response, request);
    }


    @Override
    public void export(ExportParam exportParam, String departId, HttpServletResponse response, String classify, String userId) {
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
                    field = "o.name";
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
                case "commentName":
                    field = "k.name";
                    break;
                default:
                    break;
            }
        }
        int count = videoMapper.findCountByCondition(field, value, departId, videoParam, classify, userId);
        int totalPage = (count - 1) / 10000 + 1;
        List<VideoExport> list = new ArrayList<>();
        for (int i = 1; i <= totalPage; i++) {
            logger.error("开始导出数据的第{}次查询:", i);
            List<VideoExport> temp = videoMapper.findExportData(i, field, value, departId, videoParam, classify, userId);
            list.addAll(temp);
        }
        logger.error("查询完毕，总条数:{}", count);
        exportWrapper.exportExcel(fileName.substring(0, fileName.lastIndexOf(".")), ExportTableEnum.video.nameZh, ExportConstant.VIDEO_EXPORT_HEADER, list, response, ExcelExport.EXCEL_FILE_2007);

    }

    @Override
    public Map<String, Object> checkExcel(Map<String, List<Map<String, String>>> sheetList, String company) {
        Map<String, Object> result = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<Map<String, String>> excelList = sheetList.get(ExportTableEnum.video.nameZh);
        if (excelList == null || excelList.size() == 0) {
            result.put("flag", false);
            result.put("error", "文件内容为空或导入的模板不正确");
            result.put("list", null);
            return result;
        }
        List<UserInfo> applyOption = userInfoService.findUsersByClassify("", Arrays.asList(ClassifyEnum.sale.index, ClassifyEnum.youhua.index));
        Map<String, String> applyUserMap = convertToUserMap(applyOption);
        List<UserInfo> photoOption = userInfoService.findUsersByClassify(company, Collections.singletonList(ClassifyEnum.product.index));
        Map<String, String> photoUserMap = convertToUserMap(photoOption);
        List<UserInfo> directorOption = userInfoService.findUsersByClassify(company, Collections.singletonList(ClassifyEnum.product.index));
        List<UserInfo> designers = userInfoService.findUsersByClassify("", Collections.singletonList(ClassifyEnum.design.index));
        directorOption.addAll(designers);
        Map<String, String> directorUserMap = convertToUserMap(directorOption);
        List<Customer> customers = customerService.findCustomerByCompany(company);
        Map<String, String> customerMap = new HashMap<>();
        for (Customer customer : customers) {
            customerMap.put(customer.getCode(), customer.getId());
        }
        List<Department> productGroup = departmentService.findByCompanyAndClassify(company, ClassifyEnum.product.index);
        Map<String, String> productMap = productGroup.stream().collect(Collectors.toMap(Department::getName, Department::getId, (key1, key2) -> key2));
        List<Dict> videoTypeList = dictService.findDictByParent("video_videotype");
        Map<String, String> videoTypeMap = convertToDictMap(videoTypeList);
        StringBuffer error = new StringBuffer();
        List<VideoModel> list = new ArrayList<>();
        Integer seq = videoMapper.selectNextId();
        seq = seq == null ? 1 : seq;
        int start = produceVideoNum();
        Date date = new Date();
        SimpleDateFormat dateFormat = new SimpleDateFormat("yyMM");
        String month = dateFormat.format(date);
        Map<String, List<Channel>> channelMap = channelService.getChannelMapList();
        StringBuilder msg;
        VideoModel videoModel;
        for (int i = 0; i < excelList.size(); i++) {
            msg = new StringBuilder();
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

            String productGroupName = excelList.get(i).get("产出组");
            productGroupName = StringUtils.isBlank(productGroupName) ? "" : productGroupName.trim();
            String productPerson = "";
            if (!StringUtils.isBlank(productGroupName)) {
                if (productGroupName.indexOf("_") == 0 && Character.isDigit(productGroupName.charAt(1))) {
                    productGroupName = productGroupName.substring(1);
                }
                productGroupName = productGroupName.replaceAll("_", "-");
                if (!productMap.containsKey(productGroupName)) {
                    msg.append("产出组不存在&nbsp;");
                } else {
                    String productGroupId = productMap.get(productGroupName);
                    List<UserInfo> productUsers = userInfoService.findUsersByDepartAndClassify(productGroupId, ClassifyEnum.product.index);
                    Map<String, String> productUserMap = convertToUserMap(productUsers);
                    String productPersonName = excelList.get(i).get("剪辑人");
                    productPersonName = StringUtils.isBlank(productPersonName) ? "" : productPersonName.trim();
                    if (!StringUtils.isBlank(productPersonName)) {
                        if (!productUserMap.containsKey(productPersonName)) {
                            msg.append("剪辑人不存在&nbsp;");
                        } else {
                            productPerson = productUserMap.get(productPersonName);
                        }
                    } else {
                        msg.append("剪辑人为空&nbsp;");
                    }
                }
            } else {
                msg.append("产出组为空&nbsp;");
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
                if (!customerMap.containsKey(customerCode)) {
                    msg.append("客户唯一编码不存在&nbsp;");
                } else {
                    customerId = customerMap.get(customerCode);
                }
            } else {
                msg.append("客户唯一编码为空&nbsp;");
            }

            String statusName = excelList.get(i).get("完成状态");
            int status = "已完成".equals(statusName) ? 1 : 0;
            String directorPersonName = excelList.get(i).get("编导");
            String photoPersonName = excelList.get(i).get("摄像");
            String directorPerson = "";
            if (!StringUtils.isBlank(directorPersonName)) {
                if (!directorUserMap.containsKey(directorPersonName)) {
                    msg.append("编导不存在&nbsp;");
                } else {
                    directorPerson = directorUserMap.get(directorPersonName);
                }
            }
            String photoPerson = "";
            if (!StringUtils.isBlank(photoPersonName)) {
                if (!photoUserMap.containsKey(photoPersonName)) {
                    msg.append("摄像不存在&nbsp;");
                } else {
                    photoPerson = photoUserMap.get(photoPersonName);
                }
            }
            String videoTypeName = excelList.get(i).get("视频类型");
            String videoType = "";
            if (!StringUtils.isBlank(videoTypeName)) {
                if (videoTypeMap.containsKey(videoTypeName)) {
                    videoType = videoTypeMap.get(videoTypeName);
                } else {
                    msg.append("视频类型不存在&nbsp;");
                }
            } else {
                msg.append("视频类型为空&nbsp;");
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
            if (msg.length() > 0) {
                String tip = msg.toString();
                String suffix = "&nbsp;";
                if (tip.endsWith(suffix)) {
                    tip = tip.substring(0, tip.length() - suffix.length());
                }
                error.append("第").append(i + 3).append("行:").append(tip).append("<br>");
            } else {
                videoModel= new VideoModel();
                videoModel.setProductPerson(productPerson);
                videoModel.setStatus(status);
                videoModel.setPublishTime(publishTime);
                videoModel.setApplyTime(applyTime);
                videoModel.setApplyPerson(applyPerson);
                videoModel.setCustomerId(customerId);
                String picNum = "V" + month + String.format("%05d", start);
                videoModel.setVideoNum(picNum);
                videoModel.setVideoType(videoType);
                videoModel.setPhotoPerson(photoPerson);
                videoModel.setDirectorPerson(directorPerson);
                videoModel.setChannelId(channelId);
                videoModel.setMediaName(channel);
                videoModel.setId(seq);
                seq++;
                start++;
                list.add(videoModel);
            }
        }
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

    private Map<String, String> convertToDictMap(List<Dict> videoTypeList) {
        Map<String, String> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        for (Dict dict : videoTypeList) {
            map.put(dict.getName(), dict.getId());
        }
        return map;
    }

    private Map<String, String> convertToUserMap(List<UserInfo> users) {
        return users.stream().collect(Collectors.toMap(UserInfo::getName, UserInfo::getId, (key1, key2) -> key2));
    }

    @Override
    public void importData(List<VideoModel> videoModels) {
        videoMapper.batchImport(videoModels);
    }

    private Integer produceVideoNum() {
        Date date = new Date();
        SimpleDateFormat dateFormat = new SimpleDateFormat("yyMM");
        String month = dateFormat.format(date);
        String prefix = "V" + month;
        List<String> videoNums = videoMapper.selectVideoNums(prefix + "%");
        int newNum = 1;
        if (videoNums != null && videoNums.size() > 0) {
            String num = videoNums.get(0);
            newNum = Integer.parseInt(num) + 1;
        }
        return newNum;
    }
}
