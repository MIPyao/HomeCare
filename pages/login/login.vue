<template>
	<view>
		<view class="slogan">
			<view class="slogan-sub-text">
				<text>省心的护理、专业的诊疗</text>
			</view>
		</view>
		<view class="container">
			<view class="center-text">
				<text>用户登录</text>
				<view>
					<form @submit="formSubmit">
						<view class="uni-form-item">
							<uni-easyinput type="text" v-model="formData.username" placeholder="电话号码/用户名/邮箱" />
						</view>
						<view class="uni-form-item">
							<uni-easyinput type="text" v-model="formData.password" placeholder="请输入密码" />
						</view>
						<view class="uni-btn-v">
							<button form-type="submit" class="primary-btn">登&nbsp;&nbsp;录</button>
						</view>
						<button @click="wechatLogin" class="bottom-btn" type="success">微信授权登录</button>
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
					username: '',
					password: ''
				},
			}
		},
		onReady() {
		
		},
		methods: {
			wechatLogin() {
				uni.login({
				    provider: 'weixin',
				    success: (res) => {
				        console.log(res)
				    },
					fail: err => {
						console.log(JSON.stringify(err));
					}
				});
			},
			formSubmit: function(e) {
				console.log('form发生了submit事件，携带数据为：' + JSON.stringify(e.detail.value))
				var formdata = e.detail.value
				uni.showModal({
					content: '表单数据内容：' + JSON.stringify(formdata),
					showCancel: false
				});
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

	.slogan {
		width: 100%;
		height: 260px;
		background: linear-gradient(90deg, #0061B2, #009BB7, #00B39E);

		.slogan-sub-text {
			text-align: center;
			font-size: 16px;
			color: #eee;
		}
	}

	.center-text {
		text-align: center;
		font-size: 20px;
		color: #4A4A4A;
		letter-spacing: 1px;
	}

	.uni-form-item {
		margin-top: 10px;
	}
	
	.bottom-btn {
		background-color: #07C160;
		color: #fff;
	}
</style>