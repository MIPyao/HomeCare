<template>
	<view>
		<view class="slogan">
			<view class="title">
				<text>{{title}}</text>
			</view>
		</view>
		<view class="container">
			<view class="center">
				<text>请先扫描患者二维码确认当前服务内容</text>
			</view>
			<view class="center" style="height: 250px;line-height: 250px;">
				<uni-icons type="scan" size="250" @click="handleScan"></uni-icons>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		onLoad: function (option) { 
			this.title = option.title; 
			this.type = option.type; 
		},
		data() {
			return {
				title: ''
			}
		},
		mounted() {

		},
		methods: {
			handleScan() {
				uni.scanCode({
					scanType: ['qrCode'],
					// 扫码成功后的回调
					success: (res) => {
						// res中包含二维码中的信息，其中就有网络链接
						// 使用navigateTo跳转，并且携带参数，参数为二维码中的链接
						uni.navigateTo({
							// 这里注意，此地址只是自己提前写好的，并且路径前面一定要加/
							url: `/pages/event/event?uid=${res.result}&type=` + this.type
						})
					}
				})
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
	
	.slogan {
		width: 100%;
		height: 80px;
		background: linear-gradient(90deg, #0061B2, #009BB7, #00B39E);
	
		.title {
			text-align: center;
			font-size: 20px;
			color: #fff;
			line-height: 80px;
		}
	}
	.center {
		font-size: 16px;
		margin-top: 50px;
		text-align: center;
	}
</style>