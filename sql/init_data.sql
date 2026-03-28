--字典表初始值
delete from dict ;
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('0','字典管理','字典管理',0,'','',0,true);

--公司
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('customer_type','公司','公司',1,'customer_type','0',1,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('customer_type_1','无双','无双',2,'customer_type','customer_type',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('customer_type_2','CUE','CUE',2,'customer_type','customer_type',1,false);

--推广主题
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('customer_subject','推广主题','推广主题',1,'customer_subject','0',1,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('customer_subject_1','主题1','主题1',2,'customer_subject','customer_subject',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('customer_subject_2','主题2','主题2',2,'customer_subject','customer_subject',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('customer_subject_3','主题3','主题3',2,'customer_subject','customer_subject',1,false);

--演员类型
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_type','客户类型','客户类型',1,'actor_type','0',1,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_type_1','个人','个人',2,'actor_type','actor_type',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_type_2','经纪公司','经纪公司',2,'actor_type','actor_type',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_type_3','无双公司直签','无双公司直签',2,'actor_type','actor_type',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_type_4','CUE公司直签','CUE公司直签',2,'actor_type','actor_type',1,false);

--年龄段
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_agelevel','年龄段','年龄段',1,'actor_agelevel','0',1,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_agelevel_2','年轻','18~24',2,'actor_agelevel','actor_agelevel',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_agelevel_3','中青年','25~35',2,'actor_agelevel','actor_agelevel',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_agelevel_4','中年','36~50',2,'actor_agelevel','actor_agelevel',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_agelevel_1','儿童','1~18',2,'actor_agelevel','actor_agelevel',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_agelevel_5','老年','50~100',2,'actor_agelevel','actor_agelevel',1,false);

--擅长行业
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_hangye','擅长行业','擅长行业',1,'actor_hangye','0',1,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_hangye_1','教育','教育',2,'actor_hangye','actor_hangye',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_hangye_2','金融','金融',2,'actor_hangye','actor_hangye',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_hangye_3','社交','社交',2,'actor_hangye','actor_hangye',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_hangye_4','小说','小说',2,'actor_hangye','actor_hangye',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_hangye_5','游戏','游戏',2,'actor_hangye','actor_hangye',1,false);
--擅长类型
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_leixing','擅长类型','擅长类型',1,'actor_leixing','0',1,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_leixing_1','情景剧','情景剧',2,'actor_leixing','actor_leixing',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_leixing_2','口播','口播',2,'actor_leixing','actor_leixing',1,false);
--擅长角色
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_juese','擅长角色','擅长角色',1,'actor_juese','0',1,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_juese_1','初中生','初中生',2,'actor_juese','actor_juese',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_juese_2','高中生','高中生',2,'actor_juese','actor_juese',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_juese_3','初中生母亲','初中生母亲',2,'actor_juese','actor_juese',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_juese_4','初中生父亲','初中生父亲',2,'actor_juese','actor_juese',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_juese_5','高中生母亲','高中生母亲',2,'actor_juese','actor_juese',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_juese_6','大龄离异女','大龄离异女',2,'actor_juese','actor_juese',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('actor_juese_7','教师','教师',2,'actor_juese','actor_juese',1,false);
--职能
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('department_classify','职能','职能',1,'department_classify','0',1,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('department_classify_8','编导','编导',2,'department_classify','department_classify',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('department_classify_7','剪辑','剪辑',2,'department_classify','department_classify',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('department_classify_6','摄像','摄像',2,'department_classify','department_classify',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('department_classify_5','统筹','统筹',2,'department_classify','department_classify',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('department_classify_4','媒介','媒介',2,'department_classify','department_classify',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('department_classify_3','优化','优化',2,'department_classify','department_classify',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('department_classify_2','运营','运营',2,'department_classify','department_classify',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('department_classify_1','销售','销售',2,'department_classify','department_classify',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('department_classify_9','制作','制作',2,'department_classify','department_classify',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('department_classify_10','需求','需求',2,'department_classify','department_classify',1,false);

--视频类型
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('video_videotype','视频类型','视频类型',1,'video_videotype','0',0,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('video_videotype_1','实拍','实拍',2,'video_videotype','video_videotype',0,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('video_videotype_2','纯剪辑','纯剪辑',2,'video_videotype','video_videotype',0,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('video_videotype_3','创意制作','创意制作',2,'video_videotype','video_videotype',0,false);

--视频表现
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('video_actcomment','视频表现','视频表现',1,'video_actcomment','0',0,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('video_actcomment_1','未设置','未设置',2,'video_actcomment','video_actcomment',0,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('video_actcomment_2','表现好','表现好',2,'video_actcomment','video_actcomment',0,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('video_actcomment_3','表现差','表现差',2,'video_actcomment','video_actcomment',0,false);


--用户表
delete from userinfo;
insert into userinfo (id,username,password,department,name,simplename,status) values('1','admin','YWRtaW4=','0','内置管理员','admin',1);

delete from roleinfo;
insert into roleinfo(id,rolename,roletype,permission,remarks) values('1','系统管理员',1,'','系统内置管理员角色，具备所有权限');

delete from userinfo_role;
insert into userinfo_role(id,roleid,userid) values ('1','1','1');

--媒体渠道
delete from channel;
insert into channel(id,media,line) values('1','360KA','品牌直达');
insert into channel(id,media,line) values('2','360KA','搜索');
insert into channel(id,media,line) values('3','360KA','品牌品秀');
insert into channel(id,media,line) values('4','360KA','手机助手');
insert into channel(id,media,line) values('5','360KA-展示类','品牌直达-PC');
insert into channel(id,media,line) values('6','360KA-展示类','品牌直达-移动');
insert into channel(id,media,line) values('7','360KA-展示类','软件管家');
insert into channel(id,media,line) values('8','360KA-展示类','导航非内容资源');
insert into channel(id,media,line) values('9','B站','信息流');
insert into channel(id,media,line) values('10','UC','汇川品牌非标');
insert into channel(id,media,line) values('11','UC','信息流');
insert into channel(id,media,line) values('12','百度KA','品牌专区');
insert into channel(id,media,line) values('13','百度KA','招商');
insert into channel(id,media,line) values('14','百度KA','地图POI');
insert into channel(id,media,line) values('15','百度KA','hao123-CPT');
insert into channel(id,media,line) values('16','百度KA','搜索排名');
insert into channel(id,media,line) values('17','百度KA','原生竞价');
insert into channel(id,media,line) values('18','百度KA','慧合平台');
insert into channel(id,media,line) values('19','百度KA','品牌丝路');
insert into channel(id,media,line) values('20','百度KA','手百开屏');
insert into channel(id,media,line) values('21','百度KA','原生GD');
insert into channel(id,media,line) values('22','今日头条','信息流');
insert into channel(id,media,line) values('23','今日头条外部渠道','信息流');
insert into channel(id,media,line) values('24','神马KA','卧龙-恒星');
insert into channel(id,media,line) values('25','神马KA','卧龙-搜索');
insert into channel(id,media,line) values('26','搜狗KA外部渠道','品牌专区');
insert into channel(id,media,line) values('27','搜狗KA外部渠道','品牌专区-网页');
insert into channel(id,media,line) values('28','搜狗KA外部渠道','品牌专区-无线');
insert into channel(id,media,line) values('29','搜狗KA外部渠道','无线品牌专区');
insert into channel(id,media,line) values('30','搜狗KA外部渠道','品牌甄选广告');
insert into channel(id,media,line) values('31','搜狗KA外部渠道','VR');
insert into channel(id,media,line) values('32','搜狗KA外部渠道','搜索');
insert into channel(id,media,line) values('33','搜狗KA外部渠道','无线品牌甄选广告');
insert into channel(id,media,line) values('34','腾讯KA','广点通');
insert into channel(id,media,line) values('35','腾讯KA','微信');
insert into channel(id,media,line) values('36','腾讯KA外部渠道','广点通');
insert into channel(id,media,line) values('37','网易有道','信息流');
insert into channel(id,media,line) values('38','知乎外部渠道','信息流');

delete from department;
insert into department (id,name,company,classify,level,description) values('1','玉婷组','customer_type_1','department_classify_1',2,'');
insert into department (id,name,company,classify,level,description) values('2','田倩组','customer_type_2','department_classify_1',2,'');
insert into department (id,name,company,classify,level,description) values('3','高倩组','customer_type_1','department_classify_1',2,'');
insert into department (id,name,company,classify,level,description) values('4','余杨刚组','customer_type_2','department_classify_2',2,'');
insert into department (id,name,company,classify,level,description) values('5','SEO组','customer_type_1','department_classify_3',2,'');
insert into department (id,name,company,classify,level,description) values('6','亚琦助理组','customer_type_1','department_classify_1',2,'');
insert into department (id,name,company,classify,level,description) values('7','媒介组','customer_type_1','department_classify_4',2,'');
insert into department (id,name,company,classify,level,description) values('8','视频组1','customer_type_1','department_classify_5',2,'');
insert into department (id,name,company,classify,level,description) values('9','视频组2','customer_type_1','department_classify_6',2,'');
insert into department (id,name,company,classify,level,description) values('10','设计组','customer_type_1','department_classify_7',2,'');
insert into department (id,name,company,classify,level,description) values('11','统筹组','customer_type_1','department_classify_8',2,'');
insert into department (id,name,company,classify,level,description) values('12','华南组','customer_type_1','department_classify_1',2,'');


delete from role_button;
insert into role_button values('1','actor','演员管理','对演员信息进行管理及查看',true,true,true,true,'1');
insert into role_button values('2','video','视频管理','对视频进行管理及查看',true,true,true,true,'1');
insert into role_button values('3','picture','图片管理','对图片进行管理及查看',true,true,true,true,'1');
insert into role_button values('4','customer','客户管理','对客户资料进行管理及查看',true,true,true,true,'1');
insert into role_button values('5','channel','渠道管理','对渠道进行管理及查看',true,true,true,true,'1');
insert into role_button values('6','system','系统管理','用户、角色、分组及字典模块的查看及管理权限',true,true,true,true,'1');


alter table role_button add column orderIndex int;
update role_button set orderIndex=1 where menuid='channel';
update role_button set orderIndex=2 where menuid='customer';
update role_button set orderIndex=3 where menuid='actor';
update role_button set orderIndex=4 where menuid='picture';
update role_button set orderIndex=5 where menuid='video';
update role_button set orderIndex=6 where menuid='system';

--道具来源
delete from dict where id like '%stage_source%';
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_source','采购渠道','采购渠道',1,'stage_source','0',1,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_source_1','个人闲置','个人闲置',2,'stage_source','stage_source',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_source_2','实体店','实体店',2,'stage_source','stage_source',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_source_3','线上网店','线上网店',2,'stage_source','stage_source',1,false);

--道具类型
delete from dict where id like '%stage_classify%';
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify','道具类型','道具类型',1,'stage_classify','0',1,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1','服饰类道具','服饰类道具',2,'stage_classify','stage_classify',1,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2','教育类道具','教育类道具',2,'stage_classify','stage_classify',1,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_3','社交类道具','社交类道具',2,'stage_classify','stage_classify',1,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4','通用道具','通用道具',2,'stage_classify','stage_classify',1,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_5','消耗品','消耗品',2,'stage_classify','stage_classify',1,true);

insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_1','假发','假发',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_2','申通快递服','申通快递服',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_3','灯神服装','灯神服装',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_4','餐厅服务员服装','餐厅服务员服装',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_5','美团外卖服','美团外卖服',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_6','布衣','布衣',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_7','校服','校服',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_8','男士正装','男士正装',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_9','医生白大褂','医生白大褂',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_10','耐克衣服','耐克衣服',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_11','旗袍','旗袍',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_12','针织裙','针织裙',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_13','长袖针织衫','长袖针织衫',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_14','女士白衬衫','女士白衬衫',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_15','男士皮鞋','男士皮鞋',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_16','领带','领带',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_17','西装外套','西装外套',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_18','外卖棉服','外卖棉服',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_19','白衬衫男','白衬衫男',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_20','军大衣','军大衣',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_21','珍珠三件套','珍珠三件套',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_22','两件套连衣裙','两件套连衣裙',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_23','女士高跟鞋','女士高跟鞋',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_24','女士内搭紧身','女士内搭紧身',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_25','社交女紧身连衣裙','社交女紧身连衣裙',3,'stage_name','stage_classify_1',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_1_26','男女睡衣','男女睡衣',3,'stage_name','stage_classify_1',1,false);


insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_1','黑板','黑板',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_2','高中练习册','高中联系册',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_3','教科书','教科书',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_4','粉笔','粉笔',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_5','初中试卷','初中试卷',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_6','桌椅','桌椅',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_7','初中高中物理试卷','初中高中物理试卷',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_8','田字格本/字帖','田字格本/字帖',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_9','铅笔刀','铅笔刀',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_10','铅笔','铅笔',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_11','各类证件','各类证件',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_12','水粉','水粉',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_13','台灯','台灯',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_14','病号服','病号服',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_15','护士服','护士服',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_16','明信片','明信片',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_17','魔方','魔方',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_18','蛋糕盒','蛋糕盒',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_19','彩纸','彩纸',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_20','古装','古装',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_21','红包','红包',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_22','时钟','时钟',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_23','马克笔','马克笔',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_24','白板擦','白板擦',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_25','吸铁石','吸铁石',3,'stage_name','stage_classify_2',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_2_26','水墨纸','水墨纸',3,'stage_name','stage_classify_2',1,false);

insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_3_1','结婚证','结婚证',3,'stage_name','stage_classify_3',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_3_2','金链子','金链子',3,'stage_name','stage_classify_3',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_3_3','仿真道具花','仿真道具花',3,'stage_name','stage_classify_3',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_3_4','名牌包包','名牌包包',3,'stage_name','stage_classify_3',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_3_5','泡泡水','泡泡水',3,'stage_name','stage_classify_3',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_3_6','烟花','烟花',3,'stage_name','stage_classify_3',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_3_7','宝箱','宝箱',3,'stage_name','stage_classify_3',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_3_8','古装靴','古装靴',3,'stage_name','stage_classify_3',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_3_9','丝带','丝带',3,'stage_name','stage_classify_3',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_3_10','太监帽子','太监帽子',3,'stage_name','stage_classify_3',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_3_11','太监帽子的特效妆盘','太监帽子的特效妆盘',3,'stage_name','stage_classify_3',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_3_12','对联','对联',3,'stage_name','stage_classify_3',1,false);


insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_5_1','暖宝宝','暖宝宝',3,'stage_name','stage_classify_5',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_5_2','黑发喷雾','黑发喷雾',3,'stage_name','stage_classify_5',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_5_3','强力胶带','强力胶带',3,'stage_name','stage_classify_5',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_5_4','柔光纸','柔光纸',3,'stage_name','stage_classify_5',1,false);


insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_1','苹果电脑模型','苹果电脑模型',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_2','仿真食物热菜','仿真食物热菜',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_3','喇叭','喇叭',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_4','眼镜','眼镜',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_5','仿真道具水果','仿真道具水果',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_6','咖啡杯','咖啡杯',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_7','墨镜','墨镜',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_8','补光灯','补光灯',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_9','快装板','快装板',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_10','螺丝刀','螺丝刀',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_11','墙壁挂画','墙壁挂画',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_12','衣架','衣架',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_13','仿生植物','仿生植物',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_14','凉拖鞋','凉拖鞋',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_15','毛拖鞋','毛拖鞋',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_16','炫光灯','炫光灯',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_17','大衣架子','大衣架子',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_18','插排','插排',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_19','偏振镜','偏振镜',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_20','蛋糕模型','蛋糕模型',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_21','直播布','直播布',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_22','大米','大米',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_23','手持熨斗','手持熨斗',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_24','黑板（大尺寸）','黑板（大尺寸）',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_25','婚纱','婚纱',3,'stage_name','stage_classify_4',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_classify_4_26','插线板','插线板',3,'stage_name','stage_classify_4',1,false);

delete from role_button where id='7';
insert into role_button values('7','stage','道具管理','对道具进行管理及查看',true,true,true,true,'1',6);
update role_button set orderIndex=6 where menuid='system'; 

delete from dict where id='department_classify_11';
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('department_classify_11','确认','确认',2,'department_classify','department_classify',1,false);

--道具状态
delete from dict where id like '%stage_status%';
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_status','道具状态','道具状态',1,'stage_status','0',1,true);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_status_1','正常','正常',2,'stage_status','stage_status',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_status_2','遗失','遗失',2,'stage_status','stage_status',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_status_3','破损','破损',2,'stage_status','stage_status',1,false);
insert into dict(id,name,description,level,type,parentid,isshow,isparent) values('stage_status_4','消耗完毕','消耗完毕',2,'stage_status','stage_status',1,false);