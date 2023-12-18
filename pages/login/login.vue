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
				<button @click="wechatLogin" class="bottom-btn" type="success">微信授权登录</button>
				<!-- <view>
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

					</form>
				</view> -->
			</view>
		</view>
		<btnlogin :zheshow='zheshow' />
	</view>
</template>

<script>
	import * as api from '@/api/index.js'
	import {
		mapActions
	} from 'vuex'
	import btnlogin from '@/components/butlogin/butlogin';
	export default {
		components: {
			btnlogin
		},
		data() {
			return {
				formData: {
					username: '',
					password: ''
				},
				zheshow: false, // 控制弹窗显示隐藏
			}
		},
		onReady() {

		},
		methods: {
			...mapActions([
				'login', "getUserInfo",
			]),
			login_zheshow() {
				this.zheshow = !this.zheshow
			},
			loset(Logon_Credentials) {
				console.log(Logon_Credentials, '登录信息')
				api.registByWechat(Logon_Credentials).then(res => {
					console.log(res)
					uni.reLaunch({
						url: '/pages/role/role'
					})
				})
			},
			wechatLogin() {
				uni.getUserInfo({
					desc: '登录的数据',
					success: (res) => {
						console.log(res, '返回的用户信息')
						uni.login({
							provider: 'weixin',
							success: (res) => {
								console.log(res, '拿到微信临时凭证code')
								let params = {
									code: res.code
								}
								// 客户端成功获取授权临时票据（code）,向业务服务器发起登录请求。
								this.login(params).then(res => {
									console.log(res)
									if (res.code === 200) {
										//获得token完成登录
										uni.setStorageSync('token', res.data);
										this.getUserInfo().then(resp => {
											if (resp.code === 200) {
												let role = resp.data.userVO.role;
												uni.reLaunch({
													url: '/pages/' + role +'/' + role
												});
											}
										})
									}
									else if (res.code === 404) {
										//如果是刚注册
										this.login_zheshow();
									}
								})
							},
							fail: err => {
								console.log(JSON.stringify(err));
							}
						});
					}
				})

			},
			// formSubmit: function(e) {
			// 	console.log('form发生了submit事件，携带数据为：' + JSON.stringify(e.detail.value))
			// 	var formdata = e.detail.value
			// 	uni.showModal({
			// 		content: '表单数据内容：' + JSON.stringify(formdata),
			// 		showCancel: false
			// 	});

			// },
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
		margin-top: 20px;
		background-color: #07C160;
		color: #fff;
	}
</style>