<template>
	<view>
		<form v-if="!completed" @submit="formSubmit">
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
					<uni-data-checkbox v-model="homemakingForm.male" :localdata="maleList"></uni-data-checkbox>
				</view>
			</view>
			<view class="uni-form-item">
				<label class="uni-form-item__label">人员年龄</label>
				<view class="uni-form-item__content">
					<uni-data-checkbox multiple v-model="homemakingForm.age" :localdata="ageList"></uni-data-checkbox>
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
		<view v-else>
			<view class="image-row">
				<image class="success-image" src="/static/form-success.png" mode="heightFix"></image>
			</view>
			<view class="success-text">家政预约已成功提交！</view>
			<view class="grey-text">您还可预约“护理诊断”及“营养餐”。</view>
			<button class="primary-btn" @tap="chooseCareworker">选择护理员</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				completed: false,
				homemakingForm: {
					visitTime: [],
					task: [],
					male: null,
					age: [],
					remarks: ''
				},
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
		methods: {
			formSubmit(e) {
				console.log('form发生了submit事件，携带数据为：' + JSON.stringify(e.detail.value))
				var formdata = e.detail.value
				uni.showModal({
					content: '表单数据内容：' + JSON.stringify(formdata),
					showCancel: false
				});
				this.completed = true;
			},
			chooseCareworker() {
				uni.navigateTo({
					url: '/pages/login/userDemand/chooseCareworker'
				})
			}
		}
	}
</script>

<style lang="scss" scoped>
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
	
	.image-row {
		text-align: center;
		padding-top: 50rpx;
		text-align: center;
		.success-image {
			height: 116px;
		}
	}
	.success-text {
		font-size: 28rpx;
		margin-top: 50rpx;
		text-align: center;
	}
	.grey-text {
		margin-top: 50rpx;
		font-size: 24rpx;
		color: $uni-text-color-grey;
		text-align: center;
	}
</style>