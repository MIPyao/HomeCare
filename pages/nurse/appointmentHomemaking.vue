<template>
	<view>
		<simpleNavigation :title="'预约家政'"></simpleNavigation>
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
			<view class="tabs">
				<v-tabs v-model="activeTab" fontSize="40rpx" line-color="#0062B3" :lineAnimation="false" active-color="#0062B3" :scroll="false"
					:tabs="['家政预约', '营养餐预约']" @change="changeTab"></v-tabs>
			</view>
			<swiper class="container-tabs__swiper" :current="swiperCurrent" @animationfinish="animationFinished">
				<swiper-item class="swiper-item">
					<form @submit="homemakingFormSubmit">
						<view class="uni-form-item">
							<label class="uni-form-item__label">上门时间</label>
							<view class="uni-form-item__content">
								<zxz-uni-data-select :v-model="homemakingForm.visitTime" multiple="true"
									:localdata="visitTimeList"></zxz-uni-data-select>
							</view>
						</view>
						<view class="uni-form-item">
							<label class="uni-form-item__label">主要任务</label>
							<view class="uni-form-item__content">
								<zxz-uni-data-select :v-model="homemakingForm.task" multiple="true"
									:localdata="taskList"></zxz-uni-data-select>
							</view>
						</view>
						<view class="uni-form-item">
							<label class="uni-form-item__label">人员性别</label>
							<view class="uni-form-item__content">
								<uni-data-checkbox v-model="homemakingForm.male"
									:localdata="maleList"></uni-data-checkbox>
							</view>
						</view>
						<view class="uni-form-item">
							<label class="uni-form-item__label">人员年龄</label>
							<view class="uni-form-item__content">
								<uni-data-checkbox multiple v-model="homemakingForm.age"
									:localdata="ageList"></uni-data-checkbox>
							</view>
						</view>
						<view class="uni-form-item">
							<label class="uni-form-item__label">备注</label>
							<view class="uni-form-item__content">
								<uni-easyinput type="textarea" v-model="homemakingForm.remarks" placeholder="请输入个性化需求内容" />
							</view>
						</view>
						<button form-type="submit" class="primary-btn">保存</button>
					</form>
				</swiper-item>
				<swiper-item class="swiper-item">
					<form @submit="nutritionalMealsFormSubmit">
						<view class="uni-form-item">
							<label class="uni-form-item__label">选择日期</label>
							<view class="uni-form-item__content">
								<picker class="form-picker" mode="date" :value="nutritionalMealsForm.date"
									:start="startDate" :end="endDate" @change="bindDateChange">
									<view class="uni-input">{{nutritionalMealsForm.date}}</view>
								</picker>
							</view>
						</view>
						<view class="uni-form-item">
							<label class="uni-form-item__label">选择时间</label>
							<view class="uni-form-item__content">
								<picker class="form-picker" mode="time" :value="nutritionalMealsForm.time" start="09:00"
									end="20:00" @change="bindTimeChange">
									<view class="uni-input">{{nutritionalMealsForm.time}}</view>
								</picker>
							</view>
						</view>
						<view class="uni-form-item">
							<label class="uni-form-item__label">选择菜品</label>
							<view class="uni-form-item__content">
								<zxz-uni-data-select :v-model="nutritionalMealsForm.dishes" multiple="true"
									:localdata="menu"></zxz-uni-data-select>
							</view>
						</view>
						<button form-type="submit" class="primary-btn">保存</button>
					</form>
				</swiper-item>
			</swiper>
		</view>
		<view>
			<!-- 提示信息弹窗 -->
			<uni-popup ref="message" type="center">
				<uni-popup-message :type="msgType" :message="messageText" :duration="2000"></uni-popup-message>
			</uni-popup>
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
				activeTab: 0,
				swiperCurrent: 0,
				msgType: 'success',
				messageText: '',
				homemakingForm: {
					visitTime: [],
					task: [],
					male: null,
					age: [],
					remarks: ''
				},
				nutritionalMealsForm: {
					date: currentDate,
					time: '9:00',
					dishes: []
				},
				menu: [{
						value: 0,
						text: "竹报平安（虾仁玉米胡萝卜甜豆）"
					},
					{
						value: 1,
						text: "年年有余（清蒸孔雀鲈鱼）"
					},
					{
						value: 2,
						text: "春色满园（蔬菜水果组合）"
					},
				],
				visitTimeList: [{
						value: 1,
						text: "每周一"
					},
					{
						value: 2,
						text: "每周二"
					},
					{
						value: 3,
						text: "每周三"
					},
					{
						value: 4,
						text: "每周四"
					},
					{
						value: 5,
						text: "每周五"
					},
					{
						value: 6,
						text: "每周六"
					},
					{
						value: 7,
						text: "每周日"
					},
				],
				taskList: [{
						value: 0,
						text: "清洗保洁"
					},
					{
						value: 1,
						text: "小件搬运"
					},
					{
						value: 2,
						text: "采买购物"
					},
				],
				maleList: [{
					value: 0,
					text: '男'
				}, {
					value: 1,
					text: '女'
				}],
				ageList: [{
					value: 0,
					text: '30岁以下'
				}, {
					value: 1,
					text: '30-40岁'
				}, {
					value: 2,
					text: '40-50岁'
				}, {
					value: 3,
					text: '50岁以上'
				}]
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
			animationFinished(e) {
				this.activeTab = e.detail.current
				this.swiperCurrent = e.detail.current
			},
			messageToggle(type,category) {
				this.msgType = type
				if (type === 'success') {
					this.messageText = `${category}预约成功`
				}
				this.$refs.message.open()
			},
			homemakingFormSubmit() {
				this.messageToggle('success','家政');
				setTimeout(function() {
					uni.navigateBack({
						delta: 1
					});
				}, 2000);
			},
			nutritionalMealsFormSubmit() {
				this.messageToggle('success','营养餐');
				setTimeout(function() {
					uni.navigateBack({
						delta: 1
					});
				}, 2000);
			},
			changeTab(index) {
				this.swiperCurrent = index
			},
			bindDateChange: function(e) {
				this.homemakingForm.date = e.detail.value
			},
			bindTimeChange: function(e) {
				this.homemakingForm.time = e.detail.value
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

	.tabs {
		margin-top: 20rpx;
	}

	.container-tabs__swiper {
		padding-top: 20rpx;
		height: calc(100vh - 500rpx);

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
				
				/deep/ .checklist-group {
					min-height: 40px;
					
					.checklist-box {
						height: 40px;
						margin: 0;
						margin-right: 25px;
					}
				}
				
			}
		}
	}
</style>