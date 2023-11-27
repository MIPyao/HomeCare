<template>
	<view>
		<simpleNavigation :title="'我的二维码'"></simpleNavigation>
		<view class="container">
			<view class="avatar-row">
				<image class="avatar" src="/static/logo.png"></image>
			</view>
			<view class="qrCode">
				<uv-qrcode ref="qrcode" :value="JSON.stringify(userData)"></uv-qrcode>
			</view>
			<view class="name">
				患者姓名
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				userData: {
					id: 1,
					name: '张女士'
				}
			}
		},
		methods: {
			
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding: 20px;
		font-size: 14px;
		line-height: 24px;
	}

	.avatar-row {
		text-align: center;

		.avatar {
			height: 100px;
			width: 100px;
			border-radius: 50%;
		}
	}
	
	.qrCode {
		margin: 20rpx 0;
		text-align: center;
		/deep/.uqrcode {
			display: inline-block;
		}
	}
	.name {
		color: #000;
		font-size: 36rpx;
		text-align: center;
	}
	
</style>