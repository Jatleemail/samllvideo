package com.zh.smallvideo.common;

public class ExportConstant {

    public static final String[] CHANNEL_COLUMN_HEADER = new String[]{"媒体简称", "媒体采购产品"};

    public static final String CHANNEL_FILENAME = "渠道导入模板.xlsx";

    public static final String USER_FILENAME = "用户导入模板.xlsx";

    public static final String[] USER_EXPORT_HEADER = new String[]{"用户名", "姓名", "身份证号", "所属分组", "职能", "简称", "手机", "Email", "备注", "启用/禁用"};

    public static final String[] USER_IMPORT_HEADER = new String[]{"用户名", "密码", "姓名", "身份证号", "所属分组", "职能", "简称", "手机", "Email", "备注"};

    public static final String CUSTOMER_FILENAME = "客户导入模板.xlsx";

    public static final String[] CUSTOMER_EXPORT_HEADER = new String[]{"客户唯一编码","客户属性", "二代简称", "客户简称", "客户全称", "推广主体",  "收款主体", "所属销售组", "备注"};

    public static final String ACTOR_FILENAME = "演员导入模板.xlsx";

    public static final String[] ACTOR_EXPORT_HEADER = new String[]{"姓名", "艺名", "性别", "身份证号码", "年龄段", "当前价位", "类别", "公司名称", "银行卡号", "开户行", "电话", "EMAIL", "常住地址", "擅长行业", "擅长类型", "擅长角色", "使用评价", "录入时间", "录入人员"};

    public static final String[] ACTOR_IMPORT_HEADER = new String[]{"姓名", "艺名", "性别", "身份证号码", "年龄段", "当前价位", "类别", "公司名称", "银行卡号", "开户行", "电话", "EMAIL", "常住地址", "擅长行业", "擅长类型", "擅长角色", "使用评价", "录入时间"};

    public static final String PICTURE_FILENAME = "图片导入模板.xlsx";

    public static final String[] PICTURE_EXPORT_HEADER=new String[]{"图片编号","需求提出人","需求提出组","需求提出时间","需求完成时间","客户唯一编码","客户简称","媒体简称","媒体采购产品","图片制作人","图片产出组","完成状态"};

    public static final String[] PICTURE_IMPORT_HEADER=new String[]{"需求提出人","需求提出时间","需求完成时间","客户唯一编码","媒体简称","媒体采购产品","图片产出组","图片制作人","完成状态"};

    public static final String VIDEO_FILENAME = "视频导入模板.xlsx";

    public static final String[] VIDEO_EXPORT_HEADER=new String[]{"视频编号","需求提出人","需求提出组","需求提出时间","需求完成时间","客户唯一编码","客户简称","媒体简称","媒体采购产品","产出组","视频类型","剪辑人","编导","摄像","视频表现","完成状态"};

    public static final String[] VIDEO_IMPORT_HEADER=new String[]{"需求提出人","需求提出时间","需求完成时间","客户唯一编码","媒体简称","媒体采购产品","视频类型","产出组","剪辑人","编导","摄像","完成状态"};

    public static final String STAGE_FILENAME = "道具导入模板.xlsx";

    public static final String[] STAGE_EXPORT_HEADER = new String[]{"采购渠道", "道具类型", "名称", "采购价格", "需求发起人", "入库时间", "责任人", "所在地", "状态", "备注"};

    public static final String[] REPORT_HEADER = new String[]{"客户简称", "客户唯一编码","客户全称", "客户属性", "收款主体", "销售组", "推广主体", "媒体简称", "媒体采购产品", "制作人", "图片", "视频", "总计", "客户总量", "个人总量", "个人-客户工作占比", "个人-总工作占比"};
}
