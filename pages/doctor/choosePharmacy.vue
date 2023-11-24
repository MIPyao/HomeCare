<template>
	<view>
		<simpleNavigation :title="'开具处方'"></simpleNavigation>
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
					共
					<view class="formNumber">
						<uni-easyinput type="number" v-model="form.amount" placeholder="数量" :clearable="false"></uni-easyinput>
					</view>
					付
				</view>
				<view class="uni-form-item">
						<zxz-uni-data-select placeholder="服用方式" v-model="form.therapy"
							:localdata="therapyList"></zxz-uni-data-select>
				</view>
				<view class="uni-form-item">
						<zxz-uni-data-select filterable placeholder="请选择您要抓药的医馆" v-model="form.pharmacy"
							:localdata="pharmacyList"></zxz-uni-data-select>
				</view>
				<button form-type="submit" class="primary-btn">完成诊疗</button>
			</form>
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
			return {
				msgType: 'success',
				messageText: '',
				form: {
					amount: 1,
					therapy: null
				},
				therapyList: [{
					value: 0,
					text: '煎服'
				},{
					value: 1,
					text: '吞服'
				}],
				pharmacyList: [{
					value: 0,
					text: '药房A'
				},{
					value: 1,
					text: '药房B'
				}]
			}
		},
		methods: {
			formSubmit() {
				this.msgType = 'success'
				this.messageText = '提交成功'
				this.$refs.message.open();
				
				setTimeout(function() {
					uni.redirectTo({
						url: '/pages/doctor/doctor'
					});
				}, 2000);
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

		/deep/ .uni-select {
			height: 40px;
			min-height: 40px;
			box-sizing: content-box;
			width: unset;
		}

		.form-picker {
			border: 1px solid #e5e5e5;
			padding-left: 20rpx;
			border-radius: 4px;
		}
		
		.formNumber {
			display: inline-block;
			width: 100rpx;
			margin: 0 20rpx;
		}
	}
</style>