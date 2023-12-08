<template>
	<view>
		<simpleNavigation :title="'工作路径查看'"></simpleNavigation>
		<view class="container">
			<view class="avatar-group">
				<image class="slot-image" src="/static/logo.png"></image>
				<view class="arrow-group">
					<uni-tag :circle="true" text="派送中" type="primary" />
					<image class="arrow" src="/static/arrow.png"></image>
				</view>
				<image class="slot-image" src="/static/logo.png"></image>
				<view class="text-group">
					<view>
						<text class="name">张天爱</text>
					</view>
					<view>
						<text class="work">上门护理</text>
					</view>
				</view>
			</view>
			<button class="btn-phone" @click="phoneCall">
				拨打电话
			</button>
		</view>
	</view>
</template>

<script>
	export default {
		onLoad: function(option) {
			this.id = option.id;
		},
		data() {
			return {
			};
		},
		methods: {
			phoneCall(number) {
				number = '10086'
				uni.makePhoneCall({
				        phoneNumber: number,
				        success: function () {
				            console.log('拨打电话成功！');
				        },
				        fail: function () {
				            console.log('拨打电话失败！');
				        }
				    });
			}
		},
	};
</script>

<style lang="scss" scoped>
	.container {
		padding: 20px;
		font-size: 14px;
		line-height: 24px;
	}
	
	.avatar-group {
		display: flex;
		justify-content: center;
		padding-bottom: 20px;
		border-bottom: 1px dashed #E9E9E9;
		position: relative;
		.arrow-group {
			display: flex;
			padding-right: 8px;
			flex: 0;
			flex-direction: column;
			text-align: center;
		}
		
		.arrow {
			width: 150rpx;
			height: 15rpx;
			margin-top: 10rpx;
			transform: rotateY(180deg);
		}
		
		.slot-image {
			display: block;
			height: 100rpx;
			width: 100rpx;
			margin-right: 5px;
			border-radius: 50%;
		}
		
		.text-group {
			display: flex;
			flex-direction: column;
			.name {
				color: #000;
				margin-right: 5px;
			}
			
			.time {
				color: #0E6AB6;
				font-size: 14px;
			}
			
			.work {
				color: #0E6AB6;
				font-size: 14px;
			}
		}
	}
	
	.btn-phone {
		background-color: #CF0000;
		color: #fff;
		border-radius: 46rpx;
		margin-top: 20rpx;
	}
</style>