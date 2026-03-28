define(['js/src/preview/previewWbk.js', 'js/src/preview/previewDh.js', 'js/src/preview/previewZs.js',
    'js/src/preview/previewXs.js', 'js/src/preview/previewDhwb.js', 'js/src/preview/previewDaytime.js',
    'js/src/preview/previewXl.js',
    'js/src/preview/previewFx.js', 'js/src/preview/form/formPage1.js', 'js/src/preview/form/formPage2.js', 'js/src/preview/form/formPage3.js',
    'js/src/preview/form/formPage4.js', 'js/src/preview/form/formPage5.js', 'js/src/preview/form/formPage6.js', 'js/src/preview/form/formPage7.js',
    'js/src/preview/form/formPage8.js', 'js/src/preview/form/formPage9.js', 'js/src/preview/form/formPage10.js', 'js/src/preview/form/formPage11.js',
    'js/src/preview/form/formPage12.js', 'js/src/preview/form/formPage13.js', 'js/src/preview/form/formPage14.js', 'js/src/preview/form/formPage15.js',
    'js/src/preview/form/formPage16.js', 'js/src/preview/form/formPage17.js', 'js/src/preview/form/formPage18.js', 'js/src/preview/form/formPage19.js',
    'js/src/preview/form/formPage20.js', 'js/src/preview/form/formPage21.js', 'js/src/preview/form/formPage22.js', 'js/src/preview/form/formPage23.js',
    'js/src/preview/form/formPage24.js', 'js/src/preview/form/formPage25.js', 'js/src/preview/form/formPage26.js'
], function (setw, setdh, setzs, setxs, setdhwb,
             setdaytime, setxl, setfx, fromA, fromB, fromC, fromD, fromE, fromF, fromG, fromH, fromI, fromJ, fromK, fromL, fromM, fromN, fromO,
             fromP, fromQ, fromR, fromS, fromT, fromU, fromV, fromW, fromX, fromY, fromZ) {
    let preview = {
        name: "预览",
        props: ["previewDialog", "listGroup", "previewGroupListA", "previewGroupListB", "styleVal"],
        template: `
			<el-dialog title="预览页面" :visible.sync="previewDialog" @close="closeFun" width="80%">
				<el-form class="qx_preview clearfix" ref="formpreview" :model="formpreview" size="mini"><!--展开后加入样式w100p-->
					<component v-for="item in previewGroupListA" :is="item"></component>
					<div class="qx_form_section clearfix" v-for = "(item,index) in listGroup" :class="{qx_inline:item.col=='double',form_customb:styleVal,form_customa:!styleVal}"><!--双列的加上qx_inline-->
						<h4 class="qx_edit_box">{{item.name}}</h4>
						<div v-for="itemChild in item.list" :key="itemChild.name" :data-val="item.val">
							<component :is="itemChild.val" :itemChild="itemChild"></component>
						</div>
					</div>
					<component v-for="item in previewGroupListB" :is="item"></component>
					<!--<div class="qx_from_footer">
						<el-button @click="closeFun" size="small">关闭</el-button>
					</div>-->
				</el-form>
			</el-dialog>
		`,
        components: {
            setw,
            setdh,
            setzs,
            setxs,
            setdhwb,
            setdaytime,
            setxl,
            setfx,
            fromA,
            fromB,
            fromC,
            fromD,
            fromE,
            fromF,
            fromG,
            fromH,
            fromI,
            fromJ,
            fromK,
            fromL,
            fromM,
            fromN,
            fromO,
            fromP,
            fromQ,
            fromR,
            fromS,
            fromT,
            fromU,
            fromV,
            fromW,
            fromX,
            fromY,
            fromZ
        },
        data() {
            return {
                formpreview: "",
            }
        },
        methods: {
            closeFun() {
                this.$emit("closeFun")
            },
        }
    }

    return preview
})
