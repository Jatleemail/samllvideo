--用户表
drop table if exists userinfo;
create table if not exists userinfo(
	id character varying(100) not null,
	username character varying(100),
	password character varying(100),
	department character varying(100),
	name character varying(100),
	simplename character varying(100),
	idnumber character varying(100),
	email character varying(100),
	remarks character varying(100),
	phone character varying(100),
	status integer,
	ip character varying(100),
	token character varying(255),
	creator character varying(100),
	updator character varying(100),
    createtime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
    updatetime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
	CONSTRAINT userinfo_pkey PRIMARY KEY (id)
) WITH ( OIDS=FALSE );
ALTER TABLE userinfo OWNER TO postgres;

--角色表
drop table if exists roleinfo;
create table if not exists roleinfo(
	id character varying(100) not null,
	rolename character varying(100),
	roletype integer,--0 无系统菜单 1 有系统菜单
	permission text,
	remarks character varying(100),
	creator character varying(100),
	updator character varying(100),
    createtime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
    updatetime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
	CONSTRAINT roleinfo_pkey PRIMARY KEY (id)
) WITH ( OIDS=FALSE );
ALTER TABLE roleinfo OWNER TO postgres;



--用户角色关联表
drop table if exists userinfo_role;
create table if not exists userinfo_role(
	id character varying(100) not null,
	roleid character varying(100),
	userid character varying(100),
	CONSTRAINT userinfo_role_pkey PRIMARY KEY (id)
) WITH ( OIDS=FALSE );
ALTER TABLE userinfo_role OWNER TO postgres;

--分组表
drop table if exists department;
create table if not exists department(
	id character varying(100) primary key,
	name character varying(100),
	company character varying(100),
	classify character varying(100),
	level integer,
	description character varying(255),
	creator character varying(100),
	updator character varying(100),
    createtime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
    updatetime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss')
)with (OIDS=FALSE);
ALTER TABLE department owner to postgres;

--演员表
drop table if exists actor;
create table if not exists actor(
	id character varying(100) not null,
	actorname character varying(255),
	displayname character varying(100),
	sex integer,
	type character varying(20),
	companyname character varying(255),
	price integer,
	comment character varying(500),
	hangye text,
	leixing text,
	juese text,
	phone character varying(100),
	address character varying(255),
	cardnum character varying(100),
	cardPic text,--身份证扫描件url
	photoUrl text,
	videoUrl text,
	bankNum character varying(100),
	bankdepart character varying(100),
	email character varying(100),
	creator character varying(100),
	updator character varying(100),
    createtime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
    updatetime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
	CONSTRAINT actor_pkey PRIMARY KEY (id)
) WITH ( OIDS=FALSE );
ALTER TABLE actor OWNER TO postgres;


--图片表
drop table if exists picture;
create table if not exists picture(
	id serial not null,
	picName character varying(255),
	productPerson character varying(100),--制作人id
	applyPerson character varying(100),--需求人id
	applyTime character varying(100),
	publishTime character varying(100),
	picnum character varying(100),
	customerid character varying(100),
	channelid  character varying(100),
	status int,
	picurl text,
    creator character varying(100),
    updator character varying(100),
    createtime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
    updatetime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
	CONSTRAINT picture_pkey PRIMARY KEY (id)
) WITH ( OIDS=FALSE );
ALTER TABLE picture OWNER TO postgres;


--视频表
drop table if exists video;
create table if not exists video(
  id serial not null,
  videonum character varying(100),
  videotype character varying(100),
  productPerson character varying(100),
  applyPerson character varying(100),
  photoperson character varying(100),
  directorperson character varying(100),
  actcomment text,
  videourl text,
  applyTime character varying(100),
  publishtime character varying(100),
  customerid character varying(100),
  channelid character varying(100),
  status int ,
  creator character varying(100),
  updator character varying(100),
  createtime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
  updatetime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
  CONSTRAINT video_pkey PRIMARY KEY (id)
) WITH ( OIDS=FALSE );
ALTER TABLE video OWNER TO postgres;

--渠道表
drop table if exists channel;
create table if not exists channel(
  id character varying(100) not null,
  media character varying(100),
  line character varying(100),
  creator character varying(100),
  updator character varying(100),
  createtime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
  updatetime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
  CONSTRAINT channel_pkey PRIMARY KEY (id)
) WITH ( OIDS=FALSE );
ALTER TABLE channel OWNER TO postgres;

--投放表
drop table if exists broadcast;
create table if not exists broadcast(
	id character varying(100) not null,
	relationtype character varying(20),
	relationObj character varying(255),
	username character varying(100),
	phone character varying(100),
	groupId character varying(100),
	personId character varying(500),
	companyname character varying(255),
	customerid character varying(255),
	channel character varying(100),
	cycle character varying(50),
	broadnum character varying(100),
	monthpay character varying(50),
	description character varying(500),
	creator character varying(100),
    updator character varying(100),
    createtime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
    updatetime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
	CONSTRAINT broadcast_pkey PRIMARY KEY (id)
) WITH ( OIDS=FALSE );
ALTER TABLE broadcast OWNER TO postgres;

--客户表
DROP TABLE if exists customer;
CREATE TABLE if not exists customer
(
  id character varying(100) NOT NULL,
  simplename character varying(255),
  wholename character varying(255),
  type character varying(100),
  channelid character varying(100),
  phone character varying(100),
  saleGroup character varying(255),
  saleperson character varying(255),
  subject character varying(255),
  demo character varying(255),
  creator character varying(100),
  updator character varying(100),
  createtime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
  updatetime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
  CONSTRAINT customer_pkey PRIMARY KEY (id)
) WITH (  OIDS=FALSE );
ALTER TABLE customer OWNER TO postgres;

--字典表
drop table if exists dict;
create table if not exists dict(
	id character varying(100) not null,
	name character varying(100),
	description character varying(255),
	level integer,
	type character varying(100),
	parentid character varying(100),
	isshow integer default 1, --0 不显示 1 显示
	isparent boolean,
    creator character varying(100),
    updator character varying(100),
    createtime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
    updatetime character varying(100) default to_char(now(),'yyyy-MM-dd HH24:mi:ss'),
	CONSTRAINT dict_pkey PRIMARY KEY (id)
) WITH (  OIDS=FALSE );
ALTER TABLE dict OWNER TO postgres;

drop table if exists filedata;
create table if not exists filedata(
id character varying(100) not null,
name character varying(255),
path text,
relateid character varying(255)
);

DROP TABLE if exists role_button;
CREATE TABLE if not exists role_button
(
  id character varying(100) NOT NULL,
  menuid character varying(100),
  menuname character varying(100),
  menudesc character varying(100),
  view boolean,
  viewall boolean,
  edit boolean,
  delete boolean,
  roleid character varying(100),
  CONSTRAINT role_button_pkey PRIMARY KEY (id)
)WITH (OIDS=FALSE);
ALTER TABLE public.role_button OWNER TO postgres;

drop table if exists stage;
create table if not exists stage(
	id  character varying(100) not null,
	source character varying(100),
	classify character varying(100),
	name character varying(100),
	price real,
	applyPerson character varying(100),
	intime character varying(100),
	confirmPerson character varying(100),
	status character varying(100),
	 CONSTRAINT stage_pkey PRIMARY KEY (id)
)WITH (OIDS=FALSE);
ALTER TABLE public.stage OWNER TO postgres;

ALTER TABLE public.userinfo ADD COLUMN classify character varying(100);

ALTER TABLE public.customer ADD COLUMN secondname character varying(100);
ALTER TABLE public.customer ADD COLUMN code character varying(100);
ALTER TABLE public.actor ADD COLUMN agelevel character varying(100);
ALTER TABLE public.actor ADD COLUMN cardtype character varying(50);
ALTER TABLE public.actor ALTER COLUMN cardtype SET DEFAULT 'actor_cardtype_1'::character varying;


ALTER TABLE public.customer ADD COLUMN cid character varying(255);
ALTER TABLE public.department ADD COLUMN orderindex integer;
ALTER TABLE public.picture ADD COLUMN medianame character varying(100);


alter table picture add column price float default 0;
alter table video add column price float default 0;