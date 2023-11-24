<template>
	<view>
		<simpleNavigation :title="'服务评价'"></simpleNavigation>
		<view class="container">
			<view class="avatar-row">
				<image class="avatar" src="/static/logo.png"></image>
			</view>
			<view class="name">
				张建国
			</view>
			<view class="activity">
				2023年3月13日营养餐
				<br/>
				服务评价
			</view>
			<view class="rate">
				<uni-rate size="50" :value="rate" style="display: inline-block;" />
			</view>
			<view class="grey">
				请您对本次服务打分，满意度5星为满分
			</view>
			<button class="primary-btn" @click="submit">提交评分</button>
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
		onLoad: function(option) {
			this.id = option.id;
		},
		data() {
			return {
				rate: null,
				msgType: 'success',
				messageText: '',
			}
		},
		methods: {
			submit() {
				this.messageText = '评分成功';
				this.$refs.message.open();
				setTimeout(function() {
					uni.navigateBack({
						delta: 1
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

	.avatar-row {
		text-align: center;

		.avatar {
			height: 100px;
			width: 100px;
			border-radius: 50%;
		}
	}


	.name {
		color: #000;
		font-size: 36rpx;
		text-align: center;
	}

	.activity {
		color: #0061B2;
		font-size: 32rpx;
		text-align: center;
	}

	.rate {
		text-align: center;
	}
	
	.grey {
		color: #666;
		font-size: 28rpx;
		text-align: center;
	}
</style>