//用户选择
(function ($) {
    function userSelect(options) {
        this.options = options;
        this.bindElement();
    }

    $.extend(userSelect.prototype, {
        bindElement: function () {
            var self = this;
            if (this.options.hasInput) {
                this.options.render.on("click", function (e) {

                    var hastableSelect = self.options.hastableSelect;
                    if (hastableSelect) {
                        if (!$(this).hasSelect($("#gj_seccon"))) return;
                    }

                    if ($(this).hasClass("has_user_select")) {//已经显示用户列表
                        self.remove();//关闭
                        $(this).removeClass("has_user_select");
                        return;
                    }
                    self.load();
                    if (self.userCache) {
                        self.init(self.userCache);
                    } else {
                        self.init(config.data);
                    }

                    e.stopPropagation();
                });
            } else {
                self.load();
                if (self.userCache) {
                    self.init(self.userCache);
                } else {
                    self.init(config.data);
                }
            }
            this.setData();
        },
        setData: function () {
            var selUser = this.options.selectUser;

            this.options.render.data("user", selUser.length ? (this.options.hasMultiple ? selUser : selUser[0]) : null);
        },
        load: function (xhr) {
            var self = this;
            this.options.render.addClass("has_user_select");
            this.dialogHtml();
            this.dialog.addClass("user_select_load");
            this.content = this.dialog.children(".user_select_content");
            this.dialog.on("click", function (e) {
                e.stopPropagation();
            });
            this.position();
            if (self.options.hasInput) {
                $(document).one("click.userselect", function () {
                    if (xhr) {
                        xhr.abort();
                    }
                    self.options.render.removeClass("has_user_select");
                    self.remove();
                });
            }
        },
        init: function (items) {
            this.userCache = items;
            this.dialog.toggleClass("user_select_load user_select_completed");
            this.itemsHtml(items);
            this.buttonPanelHtml();//按钮面板
            this.attachEvent();
            this.position();
            this.options.complete.call(this.options.render);
        },
        position: function () {
            var target = this.options.render;
            var offset = target.offset();
            var left = this.options.showArrow ? (offset.left + target.outerWidth() / 2) - this.dialog.width() / 2 : offset.left;
            var top = offset.top + target.outerHeight() + (this.options.showArrow ? 7 : 0);
            var winheight = $(window).height();
            var wheight = winheight - top;
            var boxheight = $(".user_select_completed").outerHeight();
            if (wheight < boxheight) {
                var top = offset.top - boxheight;
            }
            this.dialog.css({
                left: left,
                top: top
            });
        },
        dialogHtml: function () {
            if (this.options.hasInput) {
                this.dialog = $('<div class="user_select_module">' + (this.options.showArrow ? '<span class="user_select_arrow"></span>' : '') + '<article class="user_select_content"></article></div>').appendTo("body");
            } else {
                var warp = this.options.render;
                this.dialog = $('<div class="user_select_module user_select_widout">' + (this.options.showArrow ? '<span class="user_select_arrow"></span>' : '') + '<article class="user_select_content"></article></div>').appendTo(warp);
            }
        },
        headerHtml: function (hasLetter) {
            var letter = ['ABCD', 'EFGH', 'IJKL', 'MNOP', 'QRST', 'UVWX', 'YZ'];
            var html = '<header class="user_select_header">';

            html += (this.options.hasMultiple ? '<label class="user_select_all"><input type="checkbox">全选</label>' : '');
            html += (this.options.hasNotLimited ? '<a class="user_select_space" href="javascript:;">不限</a>' : '');
            html += '<nav class="user_select_letter">';
            html += $.map(letter, function (value, key) {
                var className = new RegExp('[' + value + ']').test(hasLetter) ? '' : 'disabled';
                return '<a class="' + className + '" href="javascript:;">' + value + '</a>';
            }).join('');

            html += '</nav></header>';

            this.content.append(html);
        },
        itemsHtml: function (items) {
            var letter = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
            var hasLetter = '';
            var index = 0;
            var template = ['', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', '', ''];//模板排序
            var input = (this.options.hasMultiple ? ['checkbox', '', '', true] : ['radio', '<span>', '</span>', false]);//单选/多选 单选开始span 单选结束span
            this.users = {};
            for (var i in items) {
                index = letter.indexOf(i.toUpperCase());
                hasLetter += i.toUpperCase();
                template[index] += '<div class="user_select_group"><label class="user_select_label">' + i.toUpperCase() + '</label><div class="user_select_items">';
                for (var j = 0; j < items[i].length; j++) {
                    template[index] += '<label class="user_select_item"><input name="user_select_module" data-username="' + items[i][j].username + '" type="' + input[0] + '" ' + this.queryDefault(items[i][j].username) + '>' + input[1] + items[i][j].name + input[2] + '</label>';
                    this.users[items[i][j].username] = items[i][j];
                }
                template[index] += '</div></div>';
            }
            this.headerHtml(hasLetter);
            this.content.append('<section class="user_select_groups">' + template.join('') + '</section>');
            this.items = this.content.children(".user_select_groups");
        },
        queryDefault: function (username) {//设置默认选中用户
            var selectUser = this.options.selectUser;
            for (var i = 0; i < selectUser.length; i++) {
                if (selectUser[i] === username) {
                    return 'checked';
                }
            }
            return '';
        },
        buttonPanelHtml: function () {
            var self = this;
            if (!this.options.hasMultiple && !this.options.hasButtonPanel || !this.options.hasInput) {
                return;
            }
            this.content.append('<footer class="user_select_fnbtn"><button class="user_select_submit">' + this.options.submitText + '</button><button class="user_select_cancle">取消</button></footer>');
            this.content.addClass("user_select_hasbtnpan");
        },
        fillInput: function (names) {//填充input标签
            var type = "";
            var val = "";
            if (!this.options.isAutoFill || this.options.render[0].nodeName.toLowerCase() !== "input" || this.options.render[0].type !== "text") {
                return;
            }
            this.options.render.val(names);
        },
        bindNotLimited: function () {//不限
            if (!this.options.hasNotLimited) {
                return
            }
            this.dialog.on("click", ".user_select_space", $.proxy(function () {
                this.fillInput("不限");
                //this.options.onSelect.call( this.options.render, null );
                this.options.onSelect.call(null, this.options.render);
                this.options.selectUser = [];
                this.setData();
                this.remove();
            }, this));
        },
        bindSelectAll: function () {//全选
            var self = this;
            if (!this.options.hasMultiple) {
                return;
            }
            this.dialog.on("change", ".user_select_all input", function () {
                self.items.find(":checkbox").prop("checked", $(this).prop("checked"));
                if (!self.options.hasInput) {
                    self.options.onSelect.call(self.options.render, _.values(this.users));
                }
            });
        },
        bindLabel: function () {//选择字母
            var self = this;
            var items = this.content.find(".user_select_groups>.user_select_group");
            var letter = this.content.find(".user_select_letter>a");
            this.dialog.on("click", ".user_select_letter>a:not(.disabled,.active)", function () {
                letter.removeClass("active");
                $(this).addClass("active");
                self.labelToItems($(this).text(), items);
            });
        },
        bindScroll: function () {//滚动用户列表
        },
        bindRadio: function () {//单选
            var options = this.options;
            if (options.hasMultiple || options.hasButtonPanel) {//多选 或 有确认按钮栏
                return;
            }
            this.dialog.on("change", ".user_select_item :radio", $.proxy(function () {
                var username = this.items.find(":checked").data("username");
                this.fillInput(this.users[username].name);
                options.onSelect.call(options.render, this.users[username]);
                options.selectUser = [username];
                this.setData();
                this.remove();
            }, this));
        },
        bindCheckboxChange: function () {
            if (this.options.hasInput) return;
            this.dialog.on("change", ".user_select_item :checkbox", $.proxy(function () {
                var users = $.map(this.items.find(":checked"), $.proxy(function (val, i) {
                    return this.users[$(val).data("username")];
                }, this));

                this.options.onSelect.call(this.options.render, users);
            }, this));
        },
        bindButtonPanel: function () {//绑定按钮栏
            var self = this;
            var options = this.options;
            if (!options.hasMultiple && !options.hasButtonPanel) {
                return;
            }
            this.dialog.on("click", ".user_select_submit", $.proxy(function () {//确认
                var checked = this.items.find(":checked");
                var selectLogin = [];
                var nameItems = [];
                var users = $.map(checked, function (value, key) {
                    var username = $(value).data('username');
                    nameItems.push(self.users[username].name);
                    selectLogin.push(username);
                    return self.users[username];
                });
                this.fillInput(nameItems.join("、"));
                options.selectUser = selectLogin;
                this.setData();
                options.onSelect.call(options.render, (options.hasMultiple ? users : users[0]));
                this.remove();
            }, this)).on("click", ".user_select_cancle", $.proxy(function () {
                this.remove();
            }, this));
        },
        getUsers: function (hasAllInfo) {
            var self = this;
            var checked = this.items.find(":checked");
            return $.map(checked, function (value, key) {
                return hasAllInfo ? self.users[$(value).data('username')] : $(value).data('username');
            });
        },
        attachEvent: function () {
            this.bindSelectAll();
            this.bindNotLimited();
            this.bindLabel();
            this.bindScroll();
            this.bindRadio();
            this.bindButtonPanel();
            this.bindCheckboxChange();
        },
        labelToItems: function (label, items) {//通过 字母 映射到 内容块
            var self = this;
            items.each(function () {
                var letter = $(this).children(".user_select_label").text();
                if (label.indexOf(letter) >= 0) {
                    self.scrollTo($(this))
                    return false;
                }
            });
        },
        getCurrItem: function () {
            var scrollTop = this.items.scrollTop();
            var parentOffsetTop = this.items.offset().top;
            var item = null;

            this.items.children(".user_select_group").each(function () {
                var self = $(this);
                if (self.offset().top + self.height() > parentOffsetTop) {
                    item = self;
                    return false;
                }
            });
            return item;
        },
        itemsToLabel: function (label, item) {//通过 内容块 映射到 字母
            var letter = $.trim(item.children(".user_select_label").text());
            label.each(function () {
                var self = $(this);
                if (self.text().indexOf(letter) >= 0) {
                    label.removeClass("active");
                    self.addClass("active");
                    return false;
                }
            });
        },
        scrollTo: function (item) {
            var scrollTop = item.position().top + this.items.scrollTop();
            var self = this;

            this.items.stop(true, false).animate({
                scrollTop: scrollTop
            });
        },
        remove: function () {
            $(document).off("click.userselect");
            this.options.render.removeClass("has_user_select");
            this.dialog.remove();
            //注意添加触发关闭窗口事件
            this.options.onClose.call(this.options.render);
        }
    });

    var config = {
        url: '/user/load/abc',
        data: null
    }

    $.fn.userSelect = function (options) {
        var self = this.eq(0);
        var defaultUsers = null;
        var obj;

        if ($.type(options) === "string") {
            obj = self.data("userSelect");
            if (obj && $.type(obj[options]) === "function") {
                var param = Array.prototype.slice.call(arguments, 1);
                return obj[options].apply(obj, param);
            }
            return;
        }

        if (self.hasClass("has_user_select")) {//禁止重复调用
            return;
        }

        var settings = $.extend({
            render: self,
            hastableSelect: false,
            hasInput: true,
            hasMultiple: false,
            hasNotLimited: false,
            hasButtonPanel: false,
            showArrow: false,
            isAutoFill: true,
            submitText: "确认",
            complete: $.noop,
            onSelect: $.noop,
            onClose: $.noop
        }, options);

        if (!settings.selectUser) {//默认用户
            defaultUsers = self.data("value");
            settings.selectUser = defaultUsers ? defaultUsers.split(",") : [];
        }

        self.data("userSelect", new userSelect(settings));
    }

    $.userSelect = {
        config: function (key, value) {
            config[key] = value;
        }
    }
})(jQuery);