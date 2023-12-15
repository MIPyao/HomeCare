<template>
	<view>
		<view class="slogan">
			<view class="hello">
				护理员，<span>{{time}}</span>好~
			</view>
			<view class="to-do">
				<ul>
					<li v-for="item in toDoList.slice(0,2)">
						{{item.dateTime}} {{item.person}}{{item.activity}}
					</li>
				</ul>
			</view>
		</view>
		<view class="container">
			<view class="btn-group">
				<button class="btn-round" @click="goToPage('/pages/careworker/housekeeping')">
					<uni-icons type="home" size="40" color="#fff" style="line-height: 40px;"></uni-icons>
					<view class="btn-text">
						家政工作
					</view>
				</button>
				<button class="btn-round" @click="goToPage('/pages/careworker/deliver')">
					<uni-icons type="cart" size="40" color="#fff" style="line-height: 40px;"></uni-icons>
					<view class="btn-text">
						配送工作
					</view>
				</button>
				<button class="btn-round" @click="goQrCode()">
					<uni-icons type="list" size="40" color="#fff" style="line-height: 40px;"></uni-icons>
					<view class="btn-text">
						首诊采集
					</view>
				</button>
				<button class="btn-round" @click="goToPage('/pages/careworker/rating')">
					<uni-icons type="medal" size="40" color="#fff" style="line-height: 40px;"></uni-icons>
					<view class="btn-text">
						工作考核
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
					dateTime: "January 12,2006 22:19:35",
					person: '张三',
					activity: '预约上门护理'
				}, {
					dateTime: "Augest 3,2023 22:19:35",
					person: '张三',
					activity: '的营养餐注意查收'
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
			},
			goQrCode() {
				uni.navigateTo({
					url: '/pages/qrCode/qrCode' +'?title=首诊采集'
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
			margin: 20px;
			width: 125px;
			height: 125px;
			border-radius: 50%;
			position: relative;
			padding: 20px 0 0;
			&:nth-of-type(1) {
				background-image: linear-gradient(#FC00B9, #B60395);
			}
			
			&:nth-of-type(2) {
				background-image: linear-gradient(#F0A600, #DF6400);
			}
			
			&:nth-of-type(3) {
				background-image: linear-gradient(#EF0000, #AB0000);
			}
			
			&:nth-of-type(4) {
				background-image: linear-gradient(#00C50E, #008F17);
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