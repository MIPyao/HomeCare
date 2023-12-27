<template>
	<view>
		<simpleNavigation :title="'预约诊疗'"></simpleNavigation>
		<view class="container">
			<view class="person-info">
				<view class="slot-header">
					<image class="slot-image" src="/static/logo.png"></image>
				</view>
				<view class="slot-body">
					<view>
						<text class="name">张天爱</text>
						<text class="age">37岁</text>
						<text class="male">女</text>
						<text class="address">海淀西苑社区</text>
					</view>
				</view>
			</view>
			<form @submit="formSubmit">
				<view class="uni-form-item">
					<label class="uni-form-item__label">诊疗方式</label>
					<view class="uni-form-item__content">
						<zxz-uni-data-select v-model="form.isOnline" :localdata="isOnlineList"></zxz-uni-data-select>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">选择日期</label>
					<view class="uni-form-item__content">
						<picker class="form-picker" mode="date" :value="form.date" :start="startDate" :end="endDate"
							@change="bindDateChange">
							<view class="uni-input">{{form.date}}</view>
						</picker>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">开始时间</label>
					<view class="uni-form-item__content">
						<picker class="form-picker" mode="time" :value="form.startTime" start="09:00" end="20:00"
							@change="bindStartTimeChange">
							<view class="uni-input">{{form.startTime}}</view>
						</picker>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">结束时间</label>
					<view class="uni-form-item__content">
						<picker class="form-picker" mode="time" :value="form.endTime" start="10:00" end="21:00"
							@change="bindEndTimeChange">
							<view class="uni-input">{{form.endTime}}</view>
						</picker>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">护理项目</label>
					<view class="uni-form-item__content">
						<zxz-uni-data-select v-model="form.carework" multiple="true"
							:localdata="careworkList"></zxz-uni-data-select>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">诊疗大夫</label>
					<view class="uni-form-item__content">
						<zxz-uni-data-select filterable v-model="form.doctor"
							:localdata="doctorList"></zxz-uni-data-select>
					</view>
				</view>

				<button form-type="submit" class="primary-btn">下一步填写病情</button>
			</form>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			const currentDate = this.getDate({
				format: true
			})
			return {
				form: {
					isOnline: null,
					date: currentDate,
					startTime: '9:00',
					endTime: '21:00',
					carework: [],
					doctor: null,
				},
				isOnlineList: [{
						value: 0,
						text: "上门诊疗"
					},
					{
						value: 1,
						text: "在线诊疗"
					}
				],
				careworkList: [{
						value: 0,
						text: "针灸"
					},
					{
						value: 1,
						text: "推拿"
					},
					{
						value: 2,
						text: "拔罐"
					},
				],
				doctorList: [{
						value: 0,
						text: '张三'
					},
					{
						value: 1,
						text: '赵四'
					},
				]
			}
		},
		computed: {
			startDate() {
				return this.getDate();
			},
			endDate() {
				return this.getDate('end');
			}
		},
		methods: {
			formSubmit() {
				uni.navigateTo({
					url: '/pages/consultation/consultation'
				})
			},
			bindDateChange: function(e) {
				this.form.date = e.detail.value
			},
			bindStartTimeChange: function(e) {
				this.form.startTime = e.detail.value
			},
			bindEndTimeChange: function(e) {
				this.form.endTime = e.detail.value
			},
			//获取日期
			getDate(type) {
				const date = new Date();
				let year = date.getFullYear();
				let month = date.getMonth() + 1;
				let day = date.getDate();
				if (type === 'end') {
					year = year + 1;
				}
				month = month > 9 ? month : '0' + month;
				day = day > 9 ? day : '0' + day;
				return `${year}-${month}-${day}`;
			}
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding: 20px;
		font-size: 14px;
		line-height: 24px;
	}

	.person-info {
		display: flex;
		padding-bottom: 20px;
		border-bottom: 1px dashed #E9E9E9;

		.slot-header {
			.slot-image {
				display: block;
				height: 40px;
				width: 40px;
				margin-right: 20px;
				border-radius: 50%;
			}
		}

		.slot-body {
			display: flex;
			padding-right: 8px;
			flex: 1;
			color: #3b4144;
			flex-direction: column;
			justify-content: space-between;
			overflow: hidden;
			line-height: 40px;

			.name {
				color: #000;
				margin-right: 20px;
				font-size: 16px;
			}

			.age {
				color: #666;
				font-size: 14px;
				margin-right: 20px;
			}

			.male {
				color: #666;
				font-size: 14px;
				margin-right: 20px;
			}

			.address {
				color: #666;
				font-size: 14px;
			}
		}
	}

	.uni-form-item {
		margin-top: 10px;

		.uni-form-item__label {
			width: 80px;
			text-align: right;
			vertical-align: middle;
			float: left;
			font-size: 14px;
			color: #606266;
			line-height: 40px;
			padding: 0 12px 0 0;
			box-sizing: border-box;
		}

		.uni-form-item__content {
			margin-left: 80px;
			line-height: 40px;
			position: relative;
			font-size: 14px;

			.form-picker {
				border: 1px solid #e5e5e5;
				padding-left: 20rpx;
				border-radius: 4px;
			}

			/deep/ .uni-select {
				height: 40px;
				min-height: 40px;
				box-sizing: content-box;
				width: unset;
			}
		}
	}
</style>