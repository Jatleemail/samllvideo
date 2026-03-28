define([], function() {
	let PieDate = [4, 5, 6, 3, 2, 3, 4, 5, 6, 7, 8, 9, 1, 1]
	const Chart = {
		template: `<div class="qx_spalarm_chart" id="chart1" v-trigger></div>`,
		directives: {
			trigger: {
				inserted: function(el) {
					console.log(this)
					PieDate = PieDate.map(function() {
						item = Math.random() * 10;
						return parseInt(item);
					})
					let ehart_line = echarts.init(el);
					let option = {
						color: ['#009bb1', '#f09d1b', '#36b100', '#fe445e', '#5a98fd', '#8853ff', '#e83434', '#b0ce0d', '#626f8b',
							'#f0d41b', '#4d35ff', '#ff6935', '#356eff', '#ff358b'
						],
						tooltip: {
							trigger: 'item',
							formatter: "{a} <br/>{b}: {c} ({d}%)"
						},
						series: [{
							name: '故障分类',
							type: 'pie',
							radius: ['60%', '80%'],
							center: ['50%', '50%'],
							label: {
								normal: {
									show: false
								}
							},
							data: [{
									value: PieDate[0],
									name: '偏暗检测'
								},
								{
									value: PieDate[1],
									name: '偏亮检测'
								},
								{
									value: PieDate[2],
									name: '偏色检测'
								},
								{
									value: PieDate[3],
									name: '模糊检测'
								},
								{
									value: PieDate[4],
									name: '噪声检测'
								},
								{
									value: PieDate[5],
									name: '条纹检测'
								},
								{
									value: PieDate[6],
									name: '遮挡检测'
								},
								{
									value: PieDate[7],
									name: '无信号检测'
								},
								{
									value: PieDate[8],
									name: '云台运动检测'
								},
								{
									value: PieDate[9],
									name: '冻结检测'
								},
								{
									value: PieDate[10],
									name: '视频抖动检测'
								},
								{
									value: PieDate[11],
									name: '场景变换检测'
								},
								{
									value: PieDate[12],
									name: '设备通断检测'
								},
								{
									value: PieDate[13],
									name: '其他干扰'
								},
							],
							animationType: 'scale',
							animationEasing: 'elasticOut',
							animationDelay: function(idx) {
								return Math.random() * 200;
							}
						}]
					};
					ehart_line.setOption(option);
					ehart_line.resize();

					$(window).resize(function() {
						ehart_line.resize();
					});
				}
			}
		}
	}
	return Chart
})
