<template>
	<view>
		<simpleNavigation :title="'事件提醒列表'"></simpleNavigation>
		<view class="container">
			<view class="select-row">
				<uni-data-select v-model="value" placeholder="请选择您要筛选的人员" :localdata="range"
					@change="change"></uni-data-select>
			</view>
			<view class="table">
				<uni-table ref="table" :loading="loading" emptyText="暂无更多数据">
					<uni-tr>
						<uni-th width="40rpx" align="center">序号</uni-th>
						<uni-th width="120rpx" align="center">今日出勤人员</uni-th>
						<uni-th width="120rpx" align="center">总体工作量</uni-th>
						<uni-th width="120rpx" align="center">已完成量</uni-th>
						<uni-th width="120rpx" align="center">提醒事件</uni-th>
					</uni-tr>
					<uni-tr v-for="(item, index) in tableData" :key="index">
						<uni-td align="center">{{ index+1 }}</uni-td>
						<uni-td align="center">
							<text class="name" @tap="goWorkListPage(item.id)">
								{{ item.name }}
							</text>
						</uni-td>
						<uni-td align="center">{{ item.overall }}</uni-td>
						<uni-td align="center">{{ item.completed }}</uni-td>
						<uni-td align="center">{{ item.notice }}</uni-td>
					</uni-tr>
				</uni-table>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				value: null,
				range: [{
						value: '1',
						text: "张天爱"
					},
					{
						value: '2',
						text: "足球"
					},
					{
						value: '3',
						text: "游泳"
					},
				],
				tableData: [{
					id: '1',
					name: '张天爱',
					overall: 10,
					completed: 7,
					notice: 5,
				},{
					id: '2',
					name: '张三',
					overall: 10,
					completed: 7,
					notice: 5,
				}]
			};
		},
		methods: {
			change(e) {
				console.log("e:", e);
			},
			goWorkListPage(id) {
				uni.navigateTo({
					url: '/pages/supervisor/workList?id='+id
				})
			}
		},
	};
</script>

<style lang="scss" scoped>
	.container {
		padding: 20px;
		font-size: 14px;
		line-height: 24px;
	}

	.select-row {
		padding-bottom: 20px;
		border-bottom: 1px solid #E9E9E9;
	}
	
	/deep/ .uni-table-th {
		padding: 20rpx 0;
		font-size: 24rpx;
	}
	.table {
		.name {
			color: #0062B4;
		}
	}
</style>