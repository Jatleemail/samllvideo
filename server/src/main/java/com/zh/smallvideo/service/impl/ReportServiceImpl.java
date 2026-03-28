package com.zh.smallvideo.service.impl;

import com.alibaba.druid.util.StringUtils;
import com.zh.smallvideo.common.CommonConst;
import com.zh.smallvideo.common.ExportConstant;
import com.zh.smallvideo.common.RespBean;
import com.zh.smallvideo.entity.*;
import com.zh.smallvideo.mapper.ParamSettingMapper;
import com.zh.smallvideo.mapper.ReportHistoryMapper;
import com.zh.smallvideo.mapper.VideoMapper;
import com.zh.smallvideo.service.*;
import com.zh.smallvideo.util.ExcelExport;
import com.zh.smallvideo.util.ExcelExportWrapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import javax.servlet.http.HttpServletResponse;
import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;
import java.util.stream.Collectors;

@Service
public class ReportServiceImpl implements ReportService {

    @Autowired
    private ParamSettingMapper paramSettingMapper;

    @Autowired
    private ReportHistoryMapper reportHistoryMapper;

    @Autowired
    private ExcelExportWrapper exportWrapper;

    @Autowired
    private VideoMapper videoMapper;


    @Autowired
    private UserInfoService userInfoService;


    @Autowired
    private CustomerService customerService;

    @Autowired
    private ChannelService channelService;

    @Autowired
    private DictService dictService;

    @Override
    public RespBean save(ParamSetting paramSetting) {
        paramSettingMapper.update(paramSetting);
        return RespBean.succ(null);
    }


    @Override
    public ParamSetting findInfo() {
        List<ParamSetting> list = paramSettingMapper.findList();
        if (list.size() > 0) {
            return list.get(0);
        }
        return new ParamSetting();
    }

    @Override
    public RespBean saveParam(ReportModel reportModel) {
        int count = reportHistoryMapper.insert(reportModel);
        if (count > 0) {
            return RespBean.succ(count);
        } else {
            return RespBean.error(count);
        }

    }

    @Override
    public Map<String, Object> listHistory(int pageIndex, int pageSize) {
        List<ReportModel> list = reportHistoryMapper.findList(pageIndex, pageSize);
        int count = reportHistoryMapper.count();
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        map.put("list", list);
        map.put("totalCount", count);
        return map;
    }

    @Override
    public Map<String, Object> listReport(Long id) {
        ParamSetting setting = findInfo();
        ReportModel reportModel = reportHistoryMapper.findById(id);
        String startTime = reportModel.getStartTime();
        String endTime = reportModel.getEndTime();
        //根据客户和图片制作人分组
        String picSqlStr = "select customerid ,channelid,productperson as userId, count(*) as piccount from picture where status=1 and  publishtime between '" + startTime + "' and '" + endTime + "' group by customerid,channelid,productperson order by customerid,channelid,productperson";
        //制作
        List<SqlResModel> dataList = videoMapper.execReportSql(picSqlStr);

        String allSqlStr = "select customerid,channelid,videotype,productperson,photoperson,directorperson from video where status=1 and  publishtime between '" + startTime + "' and '" + endTime + "' order by customerid,channelid";
        List<VideoResult> allVideos = videoMapper.findVideoResultBySql(allSqlStr);
        Map<String, Map<String, Double>> videoMap = new HashMap<>(CommonConst.MAP_INT_SIZE);
        for (VideoResult videoResult : allVideos) {
            String customerid = videoResult.getCustomerid();
            String channelid = StringUtils.isEmpty(videoResult.getChannelid()) ? "--" : videoResult.getChannelid();
            String directorid = videoResult.getDirectorperson();
            String productid = videoResult.getProductperson();
            String photoid = videoResult.getPhotoperson();
            String videotype = videoResult.getVideotype();
            String unionKey = customerid + ":" + channelid;
            double total;
            Map<String, Double> map = videoMap.containsKey(unionKey) ? videoMap.get(unionKey) : new HashMap<>(CommonConst.MAP_INT_SIZE);
            double productCount = map.containsKey(productid) ? map.get(productid) : 0;
            double photoCount;
            double directorCount;
            if ("video_videotype_1".equals(videotype)) {
                //实拍
                productCount += setting.getRealEdit();
                if (!StringUtils.isEmpty(directorid)) {
                    directorCount = map.containsKey(directorid) ? map.get(directorid) : 0;
                    directorCount += setting.getRealDirector();
                    map.put(directorid, directorCount);
                }
                if (!StringUtils.isEmpty(photoid)) {
                    photoCount = map.containsKey(photoid) ? map.get(photoid) : 0;
                    photoCount += setting.getRealCamera();
                    map.put(photoid, photoCount);
                }
            } else if ("video_videotype_2".equals(videotype)) {
                //纯剪辑
                total = setting.getEditTotalRate();
                productCount += total;
            } else if ("video_videotype_3".equals(videotype)) {
                //创意制作
                productCount += setting.getArticEdit();
                if (!StringUtils.isEmpty(directorid)) {
                    directorCount = map.containsKey(directorid) ? map.get(directorid) : 0;
                    directorCount += setting.getArticDirector();
                    map.put(directorid, directorCount);
                }
            }
            map.put(productid, productCount);
            videoMap.put(unionKey, map);
        }

        for (Map.Entry<String, Map<String, Double>> entry : videoMap.entrySet()) {
            String unionKey = entry.getKey();
            String[] keys = unionKey.split(":");
            String customerid = keys[0];
            String channelid = keys[1];
            Map<String, Double> map = entry.getValue();
            for (Map.Entry<String, Double> item : map.entrySet()) {
                SqlResModel sqlResModel = new SqlResModel(customerid, channelid, item.getKey(), item.getValue());
                dataList.add(sqlResModel);
            }
        }
        Map<String, Customer> customerMap = getCustomerDictMap();
        Map<String, Channel> channelMap = getChannelMap();
        Map<String, String> userMap = getUserDictMap();
        Map<String, ReportData> res = new HashMap<>(CommonConst.MAP_INT_SIZE);
        for (SqlResModel sqlResModel : dataList) {
            String customerId = sqlResModel.getCustomerid();
            String channelId = sqlResModel.getChannelid();
            String userId = sqlResModel.getUserId();
            Customer customer = customerMap.containsKey(customerId) ? customerMap.get(customerId) : new Customer();
            String customerCode = customer.getCode();
            String userName = userMap.getOrDefault(userId, "");
            if (!StringUtils.isEmpty(customerCode) && (!StringUtils.isEmpty(userName))) {
                String key = customerCode + ":" + channelId + ":" + userName + ":" + customer.getSimpleName();
                double piccount = sqlResModel.getPiccount();
                double videocount = sqlResModel.getVideocount();
                ReportData reportData = res.containsKey(key) ? res.get(key) : new ReportData();
                piccount += reportData.getPiccount();
                videocount += reportData.getVideocount();
                reportData.setPiccount(piccount);
                reportData.setVideocount(videocount);
                reportData.setCustomer(customer);
                res.put(key, reportData);
            }
        }
        List<ReportViewModel> list = new ArrayList<>();
        Map<String, Double> cusMap = new HashMap<>(CommonConst.MAP_INT_SIZE);
        LinkedHashMap<String, Double> perMap = new LinkedHashMap<>();
        for (Map.Entry<String, ReportData> entry : res.entrySet()) {
            String key = entry.getKey();
            String[] arr = key.split(":");
            ReportData data = entry.getValue();
            double totalcount = data.getPiccount() + data.getVideocount();
            double perTotal = perMap.containsKey(arr[2]) ? perMap.get(arr[2]) : 0;
            perTotal += totalcount;
            perMap.put(arr[2], perTotal);
            double cusTotal = cusMap.containsKey(arr[3]) ? cusMap.get(arr[3]) : 0;
            cusTotal += totalcount;
            cusMap.put(arr[3], cusTotal);
            ReportViewModel model = new ReportViewModel(arr[0], data.getCustomer(), arr[2], data.getPiccount(), formatDouble(data.getVideocount()), totalcount);
            model.setChannel(channelMap.get(arr[1]));
            list.add(model);
        }
        for (ReportViewModel model : list) {
            double ptotal = perMap.containsKey(model.getUserName()) ? perMap.get(model.getUserName()) : 0;
            Customer customer = model.getCustomer();
            double ctotal = 0;
            if (customer != null) {
                String simplename = customer.getSimpleName();
                ctotal = cusMap.containsKey(simplename) ? cusMap.get(simplename) : 0;
            }
            double crate = ctotal > 0 ? formatDouble((model.getTotalCount() / ctotal) * 100) : 0;
            double prate = ptotal > 0 ? formatDouble((model.getTotalCount() / ptotal) * 100) : 0;
            model.setPtotal(ptotal);
            model.setCtotal(ctotal);
            model.setPrate(prate);
            model.setCrate(crate);
        }
        list.sort(Comparator.comparing(o -> o.getCustomer().getSimpleNameName()));
        Map<String, Object> map = new HashMap<>(CommonConst.MAP_INT_SIZE);
        map.put("list", list);
        List<PieData> clist = getPieList(cusMap);
        List<String> ctitle = getPieTitle(clist);
        map.put("clist", clist);
        map.put("ctitle", ctitle);
        map.put("ulist", perMap.values());
        map.put("utitle", perMap.keySet());
        return map;
    }

    private Map<String, Channel> getChannelMap() {
        Map<String, Channel> map = new HashMap<>();
        List<Channel> list = channelService.findAll();
        for (Channel channel : list) {
            map.put(channel.getId(), channel);
        }
        return map;
    }

    private double formatDouble(double number) {
        BigDecimal bg = new BigDecimal(number);
        number = bg.setScale(1, RoundingMode.HALF_UP).doubleValue();
        return number;
    }

    private List<String> getPieTitle(List<PieData> clist) {
        List<String> ctitle = new ArrayList<>();
        String[] colors = new String[]{"#45C2E0", "#C1EBDD", "#FFC851", "#5A5476", "#1869A0", "#FF9393", "#1ab394", "#79d2c0", "#00FFFF", "#00FF00"};
        for (int i = 0; i < clist.size(); i++) {
            PieData pieData = clist.get(i);
            ctitle.add(pieData.getName());
            pieData.setItemStyle(colors[i]);
        }
        return ctitle;
    }

    private List<PieData> getPieList(Map<String, Double> cusMap) {
        List<PieData> clist = new ArrayList<>();
        Map<String, String> dictMap = dictService.findDictByParent("customer_simplename").stream().collect(Collectors.toMap(Dict::getId, Dict::getName, (val1, val2) -> val2));
        for (Map.Entry<String, Double> entry : cusMap.entrySet()) {
            String key = entry.getKey();
            String name = dictMap.getOrDefault(key, "--");
            PieData pieData = new PieData(entry.getValue(), name);
            clist.add(pieData);
        }
        clist.sort((o1, o2) -> (int) (o2.getValue() - o1.getValue()));
        clist = clist.size() >= 10 ? clist.subList(0, 10) : clist;
        return clist;
    }


    private Map<String, Customer> getCustomerDictMap() {
        Map<String, Customer> customerMap = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<Customer> list = customerService.findAll();
        for (Customer dict : list) {
            customerMap.put(dict.getId(), dict);
        }
        return customerMap;
    }

    @Override
    public void download(Long id, HttpServletResponse response) {
        ReportModel model = reportHistoryMapper.findById(id);
        Map<String, Object> map = listReport(id);
        List<ReportViewModel> list = (List<ReportViewModel>) map.get("list");
        List<ReportExportModel> result = new ArrayList<>();
        for (ReportViewModel data : list) {
            String crate = data.getCrate() + "%";
            String urate = data.getPrate() + "%";
            Customer customer = data.getCustomer();
            ReportExportModel exportModel = new ReportExportModel(customer.getSimpleNameName(), data.getUserName(), data.getPicCount(), data.getVideoCount(), data.getTotalCount(), data.getCtotal(), data.getPtotal(), crate, urate);
            if (customer != null) {
                exportModel.setCustomerCode(customer.getCode());
                exportModel.setWholeName(customer.getWholeNameName());
                exportModel.setTypeName(customer.getTypeName());
                exportModel.setSubjectName(customer.getSubjectName());
                exportModel.setOwnerPropName(customer.getOwnerPropName());
                exportModel.setSaleGroupName(customer.getSaleGroupName());
            }

            Channel channel = data.getChannel();
            if (channel != null) {
                exportModel.setLineName(channel.getLineName());
                exportModel.setMediaName(channel.getMediaName());
            }
            result.add(exportModel);
        }
        exportWrapper.exportExcel(model.getName(), model.getName(), ExportConstant.REPORT_HEADER, result, response, ExcelExport.EXCEL_FILE_2007);
    }

    @Override
    public void deleteById(Long id) {
        reportHistoryMapper.deleteById(id);
    }

    private Map<String, String> getUserDictMap() {
        Map<String, String> userDictMap = new HashMap<>(CommonConst.MAP_INT_SIZE);
        List<UserInfo> users = userInfoService.findAll();
        for (UserInfo user : users) {
            userDictMap.put(user.getId(), user.getName());
        }
        return userDictMap;
    }
}
