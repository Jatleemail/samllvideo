-- 图片类型功能数据库变更
-- 执行顺序：先字段变更，再执行字典初始化

ALTER TABLE picture
    ADD COLUMN IF NOT EXISTS pictype VARCHAR(50);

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
