package com.zh.smallvideo.controller;

import com.zh.smallvideo.service.CustomerService;
import com.zh.smallvideo.service.DictService;
import com.zh.smallvideo.service.PictureService;
import com.zh.smallvideo.service.VideoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class TestController {

    @Autowired
    CustomerService customerService;

    @Autowired
    PictureService pictureService;

    @Autowired
    VideoService videoService;

    @Autowired
    DictService dictService;

    @GetMapping(value = "/test")
    public String test() {
        return "start OK!";
    }

    @GetMapping(value = "/ceshi")
    public String ceshi() {
        String str = "58同城\n" +
                "58同城-zm\n" +
                "Autodesk\n" +
                "Autodesk\n" +
                "Autodesk\n" +
                "Autodesk\n" +
                "Autodesk\n" +
                "BOSS直聘\n" +
                "BOSS直聘\n" +
                "BOSS直聘\n" +
                "BOSS直聘\n" +
                "BOSS直聘\n" +
                "i云保\n" +
                "OPPO\n" +
                "OPPO\n" +
                "OPPO\n" +
                "OPPO\n" +
                "OPPO\n" +
                "OPPO\n" +
                "OPPO\n" +
                "OPPO\n" +
                "OPPO\n" +
                "OPPO\n" +
                "OPPO\n" +
                "OPPO\n" +
                "OPPO\n" +
                "OPPO\n" +
                "soul\n" +
                "阿牛学院\n" +
                "爱邦保险\n" +
                "白小T-daisy\n" +
                "白小T-余总\n" +
                "伴财学堂\n" +
                "宝马\n" +
                "北京粉笔\n" +
                "哔哩哔哩\n" +
                "博大超群\n" +
                "博冠\n" +
                "博学明辨\n" +
                "不就\n" +
                "步天天\n" +
                "步天天\n" +
                "步天天\n" +
                "步天天\n" +
                "超级WIFI\n" +
                "达内教育\n" +
                "帝易鑫\n" +
                "点淘\n" +
                "顶点财经\n" +
                "顶点财经\n" +
                "顶点财经\n" +
                "东鹏饮料\n" +
                "东鹏饮料\n" +
                "豆蔻\n" +
                "豆蔻\n" +
                "豆蔻-zh\n" +
                "豆蔻-zh\n" +
                "豆蔻-zh\n" +
                "樊登读书\n" +
                "方太\n" +
                "方太\n" +
                "飞鹤乳业\n" +
                "甘肃省旅游局\n" +
                "高途课堂-daisy\n" +
                "高途课堂-zm\n" +
                "工商银行\n" +
                "瓜瓜龙绘本\n" +
                "瓜子二手车\n" +
                "广誉远\n" +
                "广州秒可\n" +
                "杭州济采采购-daisy\n" +
                "杭州济采采购-daisy\n" +
                "杭州济采采购-daisy\n" +
                "杭州济采采购-daisy\n" +
                "杭州济采采购-daisy\n" +
                "杭州济采采购-daisy\n" +
                "杭州小伴熊-daisy\n" +
                "杭州小伴熊-zm\n" +
                "杭州小伴熊-zm\n" +
                "好好住\n" +
                "河南中原消金\n" +
                "河南中原消金\n" +
                "黑牛保险\n" +
                "黑牛保险\n" +
                "黑牛保险\n" +
                "黑牛保险\n" +
                "黑牛保险\n" +
                "宏碁\n" +
                "环球网校\n" +
                "火花思维\n" +
                "火花思维\n" +
                "火花思维\n" +
                "货拉拉\n" +
                "货拉拉\n" +
                "货拉拉\n" +
                "极客公社-变色牛\n" +
                "极快清理大师\n" +
                "加推\n" +
                "捷捷贷\n" +
                "卡数\n" +
                "开课吧\n" +
                "开课吧\n" +
                "开课吧\n" +
                "开课吧\n" +
                "开课吧\n" +
                "开课吧\n" +
                "开课吧\n" +
                "开课吧\n" +
                "开课吧\n" +
                "开课吧\n" +
                "开课吧\n" +
                "康袈房产\n" +
                "酷狗\n" +
                "快财学院\n" +
                "快手\n" +
                "拉勾招聘\n" +
                "乐歌\n" +
                "乐学帮\n" +
                "链家\n" +
                "链家\n" +
                "链家\n" +
                "链家\n" +
                "链家\n" +
                "链家\n" +
                "链家\n" +
                "链家\n" +
                "链家\n" +
                "鎏悦科技\n" +
                "龙里国丰村镇银行\n" +
                "美术宝1V1\n" +
                "萌想科技\n" +
                "米读小说-gy\n" +
                "米读小说-tim\n" +
                "魔力红\n" +
                "南京市旅游委员会\n" +
                "派学车\n" +
                "平安金融\n" +
                "七猫\n" +
                "汽水儿APP\n" +
                "轻甜\n" +
                "轻甜\n" +
                "趣多省-tim\n" +
                "趣多省-tim\n" +
                "趣多省-tim\n" +
                "趣头条-zm\n" +
                "趣头条-蛮多-Tim\n" +
                "趣头条-米速-Tim\n" +
                "融360\n" +
                "融360\n" +
                "上海灵擎\n" +
                "上海灵擎\n" +
                "上海灵擎\n" +
                "上海灵擎\n" +
                "上海掌答\n" +
                "尚河传媒\n" +
                "书旗小说\n" +
                "书旗小说\n" +
                "水滴保-daisy\n" +
                "水滴保-daisy\n" +
                "太平金运\n" +
                "太平资产管理\n" +
                "探探\n" +
                "淘宝\n" +
                "淘宝-tom\n" +
                "淘金号\n" +
                "天鹅到家\n" +
                "天鹅到家\n" +
                "天鹅到家\n" +
                "土拨鼠\n" +
                "土拨鼠\n" +
                "玩物得志\n" +
                "万泽翔翔\n" +
                "微光\n" +
                "微光\n" +
                "微鲤看看\n" +
                "微淼财商\n" +
                "微淼财商\n" +
                "微视\n" +
                "我爱我家\n" +
                "我爱我家\n" +
                "小船出海教育\n" +
                "小红书\n" +
                "小叶子\n" +
                "心力互动\n" +
                "心力互动\n" +
                "新特汽车\n" +
                "学而思\n" +
                "学而思\n" +
                "迅雷\n" +
                "亚洲航空\n" +
                "亚洲航空\n" +
                "亚洲航空\n" +
                "阳光保险\n" +
                "阳光保险\n" +
                "阳光保险\n" +
                "伊对\n" +
                "银天下\n" +
                "银天下\n" +
                "银天下\n" +
                "银天下\n" +
                "银天下\n" +
                "银天下\n" +
                "银天下\n" +
                "英论阁\n" +
                "映客\n" +
                "优酷\n" +
                "有道教育-daisy\n" +
                "有道教育-zm\n" +
                "有道教育-余总\n" +
                "有道教育-余总\n" +
                "有道教育-余总\n" +
                "柚见网络\n" +
                "阅友\n" +
                "掌阅科技\n" +
                "掌阅科技\n" +
                "招商信诺\n" +
                "知可商务\n" +
                "中博教育\n" +
                "中广资本\n" +
                "中信证券\n";
        String[] names = str.split("\n");

        return "ss";
    }
}
