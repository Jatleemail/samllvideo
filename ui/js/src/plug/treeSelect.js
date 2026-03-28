define([], function() {
	let plug = {
		props: {
			// 配置项
			props: {
				type: Object,
				default: {
					value: 'id', // ID字段名
					label: 'title', // 显示名称
					children: 'children' // 子级字段名
				}
			},

			// 选项列表数据(树形结构的对象数组)
			options: {
				type: Array,
				default: []
			},

			// 初始值
			value: {
				type: Number,
				default: null
			},

			// 可清空选项
			clearable: {
				type: Boolean,
				default: true
			},

			// 自动收起
			accordion: {
				type: Boolean,
				default: false
			}
		},
		template: `<el-select :value="valueTitle" filterable :filter-method="filterNodeS" :clearable="clearable" @clear="clearHandle" @focus="clearSel">
			<el-option :value="valueTitle" :label="valueTitle" class="options">
			  <el-tree  
				id="tree-option"
				ref="selectTree"
				:accordion="accordion"
				:data="options"
				:props="props"
				:node-key="props.value"    
				:default-expanded-keys="defaultExpandedKey"
				:filter-node-method="filterNode"
				@node-click="handleNodeClick">
			  </el-tree>
			</el-option>
		</el-select>`,
		data() {
			return {
				valueId: null,
				valueTitle: '',
				defaultExpandedKey: ["jilin"],
				filterTextS:''
			}
		},
		mounted() {
			console.log("id", this.value),
				this.valueId = this.value, // 初始值
				this.initHandle()
				this.filterTextS = ''
		},
		methods: {
			// 初始化值
			initHandle() {
				if (this.valueId) {
					this.valueTitle = this.$refs.selectTree.getNode(this.valueId).data[this.props.label] // 初始化显示
					this.$refs.selectTree.setCurrentKey(this.valueId) // 设置默认选中
					this.defaultExpandedKey = [this.valueId] // 设置默认展开
				}
				this.initScroll()
			},
			// 初始化滚动条
			initScroll() {
				this.$nextTick(() => {
					let scrollWrap = document.querySelectorAll('.el-scrollbar .el-select-dropdown__wrap')[0]
					let scrollBar = document.querySelectorAll('.el-scrollbar .el-scrollbar__bar')
					scrollWrap.style.cssText = 'margin: 0px; max-height: none; overflow: hidden;'
					scrollBar.forEach(ele => ele.style.width = 0)
				})
			},
			// 切换选项
			handleNodeClick(node) {
				this.valueTitle = node[this.props.label]
				this.valueId = node[this.props.value]
				this.$emit('getValue', this.valueId)
				this.defaultExpandedKey = []
			},
			// 清除选中
			clearHandle() {
				this.valueTitle = ''
				this.valueId = null
				this.defaultExpandedKey = []
				this.clearSelected()
				this.$emit('getValue', null)
				this.filterTextS = ''
			},
			// 清空选中样式
			clearSelected() {
				let allNode = document.querySelectorAll('#tree-option .el-tree-node')
				allNode.forEach((element) => element.classList.remove('is-current'))
			},
			clearSel(){
				this.filterTextS = ''
			},
			filterNode(value, data) {
				if (!value) return true;
				return data.label.indexOf(value) !== -1;
			},
			filterNodeS(value){
				console.log(value);
				this.filterTextS = value;
			}
		},
		watch: {
			value() {
				this.valueId = this.value
				this.initHandle()
			},
			filterTextS(val) {
				this.$refs.selectTree.filter(val);
			}
		},
	}

	return plug;
})
