<template>
	<view>
		<simpleNavigation :title="'用户信息录入'"></simpleNavigation>
		<view class="container">
			<view class="center-text">
				<view>
					<form @submit="formSubmit">
						<view class="uni-form-item">
							<label class="uni-form-item__label">姓名</label>
							<view class="uni-form-item__content">
								<uni-easyinput type="text" v-model="formData.name" placeholder="请输入姓名" />
							</view>
						</view>
						<view class="uni-form-item">
							<label class="uni-form-item__label">详细地址</label>
							<view class="uni-form-item__content">
								<uni-easyinput type="text" v-model="formData.address" placeholder="请输入详细地址" />
							</view>
						</view>
						<view class="uni-form-item">
							<label class="uni-form-item__label">性别</label>
							<view class="uni-form-item__content">
								<uni-data-checkbox v-model="formData.male" :localdata="maleList"></uni-data-checkbox>
							</view>
						</view>
						<view class="uni-form-item">
							<label class="uni-form-item__label">年龄</label>
							<view class="uni-form-item__content">
									<uni-easyinput type="number" v-model="formData.age" placeholder="请输入年龄" />
							</view>
						</view>
						<view class="uni-btn-v">
							<button form-type="submit" class="primary-btn">下一步</button>
						</view>

					</form>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				formData: {
					name: '',
					age: '',
					adress: '',
					male: null
				},
				maleList: [{
					value: 0,
					text: '男'
				}, {
					value: 1,
					text: '女'
				}],
			}
		},
		onReady() {

		},
		methods: {
			formSubmit: function(e) {
				console.log('form发生了submit事件，携带数据为：' + JSON.stringify(e.detail.value))
				var formdata = e.detail.value
				uni.showModal({
					content: '表单数据内容：' + JSON.stringify(formdata),
					showCancel: false
				});
				uni.navigateTo({
					url: '/pages/login/userDemand/index'
				})
			},
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding: 20px;
		font-size: 14px;
		line-height: 24px;
	}
	
	.center-text {
		text-align: center;
		font-size: 20px;
		color: #4A4A4A;
		letter-spacing: 1px;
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
</style>