<template>
	<view>
		<view class="slogan">
			<view class="title">
				<text>工作考核</text>
			</view>
		</view>
		<view class="container">
			<view class="person-info">
				<view class="slot-header">
					<image class="slot-image" src="/static/logo.png"></image>
				</view>
				<view class="slot-body">
					<view>
						<text class="name">张天爱</text>
						<uni-tag text="护理员" type="primary"/>
					</view>
					<view>
						<uni-rate :readonly="true" :value="rate" :is-fill="false" style="display: inline-block;vertical-align: sub;"/>综合评分：4.0
					</view>
				</view>
			</view>
			<view class="rate">
				<view class="rate-title">家政服务</view>
				<view class="rate-detail">
					日常保洁
					<text class="score">综合评分：4.0</text>
				</view>
				<view class="rate-detail">
					重物搬运
					<text class="score">综合评分：4.0</text>
				</view>
				<view class="rate-detail">
					家电维修
					<text class="score">综合评分：4.0</text>
				</view>
				<view class="rate-detail">
					老人护理
					<text class="score">综合评分：4.0</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				rate: 4.0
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
	
	.person-info {
		display: flex;
		padding-bottom: 20px;
	
		.slot-header {
			.slot-image {
				display: block;
				height: 60px;
				width: 60px;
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
	
			.name {
				color: #000;
				margin-right: 10px;
				font-size: 20px;
				vertical-align: bottom;
			}
	
		}
	}
	
	.rate {
		.rate-title {
			font-size: 20px;
			margin-bottom: 10px;
		}
		.rate-detail {
			line-height: 40px;
			padding-left: 10px;
			font-size: 16px;
			.score {
				font-size: 14px;
				color: #666;
				margin-left: 20px;
			}
		}
	}
</style>