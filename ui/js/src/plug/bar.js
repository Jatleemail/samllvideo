define([], function() {
	let BarDate = [1506, 780, 780, 118, 102]
	const Chart = {
		template: `<div class="qx_sbtjl" id="chart1" v-trigger></div>`,
		directives: {
			trigger: {
				inserted: function(el) {
					BarDate = BarDate.map(function(item) {
						item = Math.random() * 1000;
						return parseInt(item);
					})
					let ehart_line = echarts.init(el);
					let pathSymbols = {
						icon01: 'image://./images/icon01.png',
						icon02: 'image://./images/icon02.png',
						icon03: 'image://./images/icon03.png',
						icon04: 'image://./images/icon04.png',
						icon05: 'image://./images/icon05.png'
					};
					let option2 = {
						tooltip: {
							trigger: 'axis',
							axisPointer: {
								type: 'none'
							},
							formatter: function(params) {
								return params[0].name + ': ' + params[0].value;
							}
						},
						grid: {
							top: '18%',
							left: '10%',
							right: '10%',
							bottom: '8%',
							// containLabel: true
						},
						xAxis: {
							data: ['设备总数', '摄像头设备数', '录像机设备数', '故障摄像头设备数', '故障录像机设备数'],
							axisTick: {
								show: false
							},
							axisLine: {
								show: false
							},
							axisLabel: {
								color: '#333',
								interval: 0,
							},

						},
						yAxis: {
							splitLine: {
								show: false
							},
							axisTick: {
								show: false
							},
							axisLine: {
								show: false
							},
							axisLabel: {
								show: false
							}
						},
						color: ['#356eff'],
						series: [{
							name: 'hill',
							type: 'pictorialBar',
							barCategoryGap: '-130%',
							// symbol: 'path://M0,10 L10,10 L5,0 L0,10 z',
							symbol: 'path://M0,10 L10,10 C5.5,10 5.5,5 5,0 C4.5,5 4.5,10 0,10 z',
							itemStyle: {
								opacity: 0.6,
								color: {
									type: 'linear',
									x: 0,
									y: 0,
									x2: 0,
									y2: 1,
									colorStops: [{
										offset: 0,
										color: '#356eff' // 0% 处的颜色
									}, {
										offset: 0.7,
										color: '#009bb1' // 50% 处的颜色
									}, {
										offset: 1,
										color: '#36b100' // 100% 处的颜色
									}],
									global: false // 缺省为 false
								}
							},
							emphasis: {
								itemStyle: {
									opacity: 1
								}
							},
							data: BarDate,
							z: 100
						}, {
							name: 'glyph',
							type: 'pictorialBar',
							barGap: '-100%',
							symbolPosition: 'end',
							symbolSize: 200,
							symbolOffset: [0, '-100%'],
							label: {
								show: true,
								position: 'insideBottom',
								textStyle: {
									fontSize: 18,
									fontWeight: 'bold',
									color: '#7a7a7a',
								}
							},
							data: [{
								value: BarDate[0],
								symbol: pathSymbols.icon01,
								symbolSize: [60, 60]
							}, {
								value: BarDate[1],
								symbol: pathSymbols.icon02,
								symbolSize: [60, 60]
							}, {
								value: BarDate[2],
								symbol: pathSymbols.icon03,
								symbolSize: [55, 55]
							}, {
								value: BarDate[3],
								symbol: pathSymbols.icon04,
								symbolSize: [60, 60]
							}, {
								value: BarDate[4],
								symbol: pathSymbols.icon05,
								symbolSize: [55, 55]
							}]
						}],
					}
					ehart_line.setOption(option2);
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
