# Picture Type Support Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 为图片管理增加“图片类型”字段，在列表中展示，在图片详情中可编辑，并且下拉选项来自 dict 表。

**Architecture:** 后端在 `picture` 表增加 `pictype` 字段，通过 `PictureModel` 和 MyBatis 查询/更新链路透出该字段；前端在图片列表增加展示列，在图片详情弹窗中增加字典驱动的下拉选择并复用现有 `/picture/update` 保存。字典选项通过现有 `/dict/find?type=pic_type` 接口获取，避免新增专用接口。

**Tech Stack:** Spring Boot 2.6.6, MyBatis XML Mapper, PostgreSQL, Vue 2 + Element UI, RequireJS

---

### Task 1: 后端模型与 Mapper 支持图片类型

**Files:**
- Modify: `server/src/main/java/com/zh/smallvideo/entity/PictureModel.java`
- Modify: `server/src/main/java/com/zh/smallvideo/mapper/PictureMapper.java`
- Modify: `server/src/main/resources/mybatis/mapper/PictureMapper.xml`

**Step 1: 增加模型字段**
- 在 `PictureModel` 中新增 `picType` 字段和 getter/setter。

**Step 2: 查询返回图片类型**
- 在 `findListByCondition` 的 select 中增加 `a.pictype as picType`。
- 如有导出需求后续扩展，再决定是否补到导出模型；本次需求先不扩展导出。

**Step 3: 更新支持图片类型**
- 在 `batchUpdate` 中增加 `pictype=#{param.picType}`。
- 保持现有接口签名不变，复用 `/picture/update`。

**Step 4: 编译验证**
Run: `mvn clean package -DskipTests`
Expected: `BUILD SUCCESS`

---

### Task 2: 图片列表增加“图片类型”列

**Files:**
- Modify: `ui/js/src/picture/tablePicture.js`

**Step 1: 增加表格列**
- 在图片编码/制作人等字段附近增加 `prop="picType"` 的列。
- 列名为“图片类型”。

**Step 2: 保持列表详情数据透传**
- 确认 `handleView`/`handleEdit` 直接复用整行 `editData`，无需额外转换。

**Step 3: 页面联调**
- 登录后进入图片管理页，确认接口返回字段后表格可展示类型值。

---

### Task 3: 图片详情增加字典驱动的图片类型下拉并保存

**Files:**
- Modify: `ui/js/src/picture/viewDetail.js`

**Step 1: 增加状态字段**
- 在 `groupforSet` 中新增 `id`、`picType`、`selectData`、`fileIds`。
- 新增 `picTypeOptions` 和 `buttonDisabled`。

**Step 2: 加载 dict 选项**
- 打开详情弹窗时请求：`/dict/find?type=pic_type`
- 将返回值绑定为下拉选项。

**Step 3: 回填当前值**
- 从 `editData.picType` 回填当前记录的图片类型。

**Step 4: 保存逻辑**
- 新增“保存”按钮。
- 组装最小更新参数：`id`、`picType`、`selectData=[id]`，调用 `/picture/update`。
- 成功后关闭弹窗，并通知父组件刷新列表。

**Step 5: 联调验证**
- 修改图片类型为 AI / 创意 / 延展 之一，保存后重新打开列表与详情确认值一致。

---

### Task 4: 提供数据库变更 SQL

**Files:**
- Create: `sql/2026-03-26-picture-type.sql`

**Step 1: 增加字段 SQL**
```sql
ALTER TABLE picture ADD COLUMN IF NOT EXISTS pictype VARCHAR(50);
```

**Step 2: 插入 dict 数据 SQL**
```sql
INSERT INTO dict(id, name, type, level, description, parentid, isparent, isshow)
VALUES ('pic_type', '图片类型', 'pic_type', 1, '图片类型', '0', true, 1)
ON CONFLICT (id) DO NOTHING;

INSERT INTO dict(id, name, type, level, description, parentid, isparent, isshow)
VALUES ('pic_type_ai', 'AI', 'pic_type', 2, 'AI图片', 'pic_type', false, 1)
ON CONFLICT (id) DO NOTHING;

INSERT INTO dict(id, name, type, level, description, parentid, isparent, isshow)
VALUES ('pic_type_creative', '创意', 'pic_type', 2, '创意图片', 'pic_type', false, 1)
ON CONFLICT (id) DO NOTHING;

INSERT INTO dict(id, name, type, level, description, parentid, isparent, isshow)
VALUES ('pic_type_extend', '延展', 'pic_type', 2, '延展图片', 'pic_type', false, 1)
ON CONFLICT (id) DO NOTHING;
```

**Step 3: 执行说明**
- 先执行字段变更，再执行字典初始化。
- 若线上已存在同 id 数据，需要人工确认名称是否一致。

---

### Task 5: 最终验证

**Files:**
- Verify: `server/src/main/java/com/zh/smallvideo/entity/PictureModel.java`
- Verify: `server/src/main/resources/mybatis/mapper/PictureMapper.xml`
- Verify: `ui/js/src/picture/tablePicture.js`
- Verify: `ui/js/src/picture/viewDetail.js`
- Verify: `sql/2026-03-26-picture-type.sql`

**Step 1: 后端编译**
Run: `mvn clean package -DskipTests`
Expected: `BUILD SUCCESS`

**Step 2: 手工验证**
- 打开 `http://localhost:8081`
- 登录系统
- 进入“图片管理”tab
- 确认列表出现“图片类型”列
- 打开“详情”窗口
- 确认可选择 `AI` / `创意` / `延展`
- 保存后刷新列表，确认值正确显示

**Step 3: 回归检查**
- 现有编辑图片功能不受影响
- 文件列表显示不受影响
- 不修改图片类型时保存不报错
