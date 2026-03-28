define([], function() {
	const Chart = {
		template: `<div class="qx_category_chart" v-trigger></div>`,
		directives: {
			trigger: {
				inserted: function(el) {
					var ehart_line = echarts.init(el);
					option = {
						tooltip: {
							formatter: function(params) {
								var res = params[0].name + '<br/>检测状态：'
								var texts = ''
								if (params[0].value === 0 || params[0].value === '0') {
									texts = '未检测'
								} else if (params[0].value === 1 || params[0].value === '1') {
									texts = '正常'
								} else if (params[0].value === -1 || params[0].value === '-1') {
									texts = '故障'
								}
								res = res + texts
								return res
							},
							trigger: 'axis',
							axisPointer: {
								type: 'line',
								lineStyle: {
									color: 'rgba(0, 0, 0, 0.37)'
								}
							}
						},
						toolbox: {
							show: true,
						},
						grid: {
							top: '15%',
							left: '10%',
							right: '5%',
							bottom: '10%',
							// containLabel: true
						},
						xAxis: {
							type: 'category',
							boundaryGap: false,
							data: ['2020-02-27', '2020-02-26', '2020-02-25', '2020-02-24', '2020-02-23', '2020-02-24', '2020-02-24']
						},
						yAxis: {
							type: 'value',
							minInterval: 1,
							axisLabel: {
								formatter: function(value) {
									var texts = []
									if (value === 1 || value === '1') {
										texts.push('正常')
									} else if (value === -1 || value === '-1') {
										texts.push('故障')
									}
									return texts
								}
							}
						},
						series: [{
							name: '设备检测状态',
							type: 'line',
							data: [1, 1, -1, 1, -1, 1, -1],
							symbol: 'diamond',
							symbolSize: 8,
							itemStyle: {
								normal: {
									 //折线点的颜色
									color: function(val){
										if(val.data===1){
											return "#36B100" //正数颜色
										}else{ 
											return "#E83434"  //负数颜色
										}
									},
								}
							},
							lineStyle: {
								normal: {
									color: "#666e79", //折线点的颜色
								}
							}
						}]
					};
					ehart_line.setOption(option);
				}
			}
		}
	}
	return Chart
})
