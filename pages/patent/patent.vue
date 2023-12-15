<template>
	<view>
		<view class="slogan">
			<view class="hello">
				患者，<span>{{time}}</span>好~
			</view>
			<view class="to-do">
				<ul>
					<li v-for="item in toDoList.slice(0,2)" :key="item.id">
						{{item.dateTime}} 有您预约的 {{item.activity}}
					</li>
				</ul>
			</view>
		</view>
		<view class="container">
			<view class="btn-group">
				<button class="btn-round" @click="goToPage('/pages/chat/chat?name=预约服务')">
					<uni-icons type="chatboxes" size="40" color="#fff" style="line-height: 40px;"></uni-icons>
					<view class="btn-text">
						预约服务
					</view>
				</button>
				<button class="btn-round" @click="goToPage('/pages/patent/myService')">
					<uni-icons type="list" size="40" color="#fff" style="line-height: 40px;"></uni-icons>
					<view class="btn-text">
						我的服务
					</view>
				</button>
				<button class="btn-round" @click="goToPage('/pages/patent/myQrCode')">
					<uni-icons type="auth" size="40" color="#fff" style="line-height: 40px;"></uni-icons>
					<view class="btn-text">
						我的二维码
					</view>
				</button>
				<button class="btn-round" @click="goToPage('/pages/index/index')">
					<uni-icons type="phone" size="40" color="#fff" style="line-height: 40px;"></uni-icons>
					<view class="btn-text">
						一键呼叫
					</view>
				</button>
			</view>
		</view>
	</view>
</template>

<script>
	import {
		judgeDate,
		judgeTime
	} from "@/utils/date";
	export default {
		data() {
			return {
				time: judgeTime(),
				toDoList: [{
					id: 1,
					dateTime: "2023/10/27 16:25:01",
					person: '张三',
					activity: '上门护理'
				}, {
					id: 2,
					dateTime: "2023/10/27 16:26:01",
					person: '张三',
					activity: '营养餐'
				}]
			}
		},
		mounted() {
			this.toDoList.forEach(item => {
				item.dateTime = judgeDate(item.dateTime);
			})
		},
		onShow() {
			uni.hideHomeButton()
		},
		methods: {
			goToPage(page) {
				uni.navigateTo({
					url: page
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
		background: linear-gradient(90deg, #0061B2, #009BB7, #00B39E);
		padding: 100rpx 40rpx 40rpx;
		box-sizing: border-box;
		.hello {
			color: #fff;
			font-size: 24px;
		}

		.to-do {
			ul li {
				color: #fff;
				list-style-type: disc;
				margin-top: 30px;
				font-size: 18px;
			}
		}
	}

	.btn-group {
		margin: 50px 0;
		text-align: center;

		.btn-round {
			display: inline-block;
			width: 125px;
			height: 125px;
			margin: 20px;
			border-radius: 50%;
			position: relative;
			padding: 20px 0 0;

			&:nth-of-type(1) {
				background-image: linear-gradient(#FC00B9, #B60395);
			}

			&:nth-of-type(2) {
				background-image: linear-gradient(#00C50E, #008F17);
			}

			&:nth-of-type(3) {
				background-image: linear-gradient(#F0A600, #DF6400);
			}

			&:nth-of-type(4) {
				background-image: linear-gradient(#EF0000, #AB0000);
			}

			.btn-icon {
				color: #fff;
			}

			.btn-text {
				line-height: 20px;
				color: #fff;
			}
		}
	}
</style>