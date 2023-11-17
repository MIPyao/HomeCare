<template>
	<view>
		<simpleNavigation :title="'预约提醒'"></simpleNavigation>
		<uni-list>
			<uni-list :border="true">
				<!-- 头像显示圆点 -->
				<uni-list-chat clickable :avatar-circle="true" title="张天爱" avatar="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png" note="您收到一条新的消息" time="2020-02-02 20:20" badge-positon="left" badge-text="dot" @click="goToChat(1,'张天爱')"></uni-list-chat>
				<!-- 右侧带角标 -->
				<uni-list-chat clickable :avatar-circle="true" title="张女士" avatar="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png" note="您收到一条新的消息" time="2020-02-02 20:20" badge-text="12" @click="goToChat(0,'张女士')"></uni-list-chat>
				<!-- 头像显示角标 -->
				<uni-list-chat clickable :avatar-circle="true" title="李天一" avatar="https://qiniu-web-assets.dcloud.net.cn/unidoc/zh/unicloudlogo.png" note="您收到一条新的消息" time="2020-02-02 20:20" badge-positon="left" badge-text="99" @click="goToChat(2,'李天一')"></uni-list-chat>
			</uni-list>
		</uni-list>
	</view>
</template>

<script>
	
	export default {
		data() {
			return {
				
			}
		},
		methods: {
			goToChat(id,name) {
				uni.navigateTo({
					url: '/pages/nurse/appointmentChat?id=' + id +'&name=' + name
				})
			}
		}
	}
</script>


<style lang="scss" scoped>
	.slogan {
		width: 100%;
		height: 80px;
		background: linear-gradient(90deg, #0061B2, #009BB7, #00B39E);
		position: relative;
	
		.title {
			text-align: center;
			font-size: 20px;
			color: #fff;
			line-height: 80px;
		}
	}
	
	.chat-custom-right {
		flex: 1;
		/* #ifndef APP-NVUE */
		display: flex;
		/* #endif */
		flex-direction: column;
		justify-content: space-between;
		align-items: flex-end;
	}
	
	.chat-custom-text {
		font-size: 12px;
		color: #999;
	}
</style>