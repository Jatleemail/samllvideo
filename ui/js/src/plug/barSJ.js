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
						 title: {
						        text: '各功能分布次数统计',
								left:'60px',
								top:'20px'
						    },
						color: ['#85ce61', '#f09d1b', '#409efe', '#fe445e', '#5a98fd', '#8853ff', '#e83434', '#b0ce0d', '#626f8b',
							'#f0d41b', '#4d35ff', '#ff6935', '#356eff', '#ff358b'
						],
						tooltip: {
							trigger: 'axis',
							axisPointer: {
								type: ''
							}
						},
						grid: {
							left: '3%',
							right: '4%',
							bottom: '3%',
							containLabel: true
						},
						xAxis: {
							type: 'value',
							boundaryGap: [0, 0.01]
						},
						yAxis: {
							type: 'category',
							data: ['登录管理','演员管理','视频管理','图片管理']
						},
						series: [{
							name: '次数',
							type: 'bar',
							data: [18,5,6,11]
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
