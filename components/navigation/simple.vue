<template>
	<view class="slogan" ref="navigation">
		<view class="back" @tap="goBack">
			<image class="arrow-left" src="/static/arrow-left.png" />
		</view>
		<view class="title">
			<text>{{title}}</text>
		</view>
	</view>
</template>

<script>
	export default {
		props: {
			title: {
				type: String,
				default: ''
			}
		},
		methods: {
			goBack(){
				uni.navigateBack({
			        delta: 1  
			    }); 
			}
		}
	}
</script>

<style lang="scss" scoped>
	.slogan {
		width: 100%;
		height: 175rpx;
		background: linear-gradient(90deg, #0061B2, #009BB7, #00B39E);
		position: relative;
		
		.back {
			position: absolute;
			left: 20rpx;
			bottom: 15rpx;
			.arrow-left {
				width: 30rpx;
				height: 40rpx;
				margin-right: 8rpx;
			}
		}
	
		.title {
			text-align: center;
			font-size: 40rpx;
			color: #fff;
			padding-top: 100rpx;
		}
	}
</style>