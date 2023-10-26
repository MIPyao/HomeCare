<template>
	<view>
		<view class="slogan">
			<view class="title">
				<text>配送工作</text>
			</view>
		</view>
		<view class="container">
			<view class="select-row">
				<uni-data-select v-model="value" placeholder="请选择您要筛选的患者或者事件类型" :localdata="range"
					@change="change"></uni-data-select>
			</view>
			<uni-list :border="true">
				<uni-list-item>
					<!-- 自定义 header -->
					<template v-slot:header>
						<view class="slot-header" @click="goToPage('/pages/qrCode/qrCode')">
							<image class="slot-image" src="/static/logo.png" mode="widthFix"></image>
						</view>
					</template>
					<!-- 自定义 body -->
					<template v-slot:body>
						<view class="slot-body" @click="goToPage('/pages/qrCode/qrCode')">
							<view>
								<text class="name">张天爱</text>
								<text class="age">37岁</text>
								<text class="male">女</text>
								<text class="address">海淀西苑社区</text>
							</view>
							<view>
								<uni-tag :circle="true" text="已预约" type="primary" />
								<text class="time">3月11日 14:00</text>
								<text class="work">配送营养餐</text>
							</view>

						</view>
					</template>
				</uni-list-item>
				<uni-list-item> 
					<!-- 自定义 header -->
					<template v-slot:header>
						<view class="slot-header" @click="goToPage('/pages/qrCode/qrCode')">
							<image class="slot-image" src="/static/logo.png" mode="widthFix"></image>
						</view>
					</template>
					<!-- 自定义 body -->
					<template v-slot:body>
						<view class="slot-body" @click="goToPage('/pages/qrCode/qrCode')">
							<view>
								<text class="name">张天爱</text>
								<text class="age">37岁</text>
								<text class="male">女</text>
								<text class="address">海淀西苑社区</text>
							</view>
							<view>
								<uni-tag :circle="true" text="已送达" type="success"/>
								<text class="time">3月11日 14:00</text>
								<text class="work">家电维修</text>
							</view>

						</view>
					</template>
				</uni-list-item>
				<uni-list-item>
					<!-- 自定义 header -->
					<template v-slot:header>
						<view class="slot-header" @click="goToPage('/pages/qrCode/qrCode')">
							<image class="slot-image" src="/static/logo.png" mode="widthFix"></image>
						</view>
					</template>
					<!-- 自定义 body -->
					<template v-slot:body>
						<view class="slot-body" @click="goToPage('/pages/qrCode/qrCode')">
							<view>
								<text class="name">张天爱</text>
								<text class="age">37岁</text>
								<text class="male">女</text>
								<text class="address">海淀西苑社区</text>
							</view>
							<view>
								<uni-tag :circle="true" text="未送达" type="error"/>
								<text class="time">3月11日 14:00</text>
								<text class="work">李大夫方剂送药</text>
							</view>
				
						</view>
					</template>
				</uni-list-item>
			</uni-list>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				value: null,
				range: [{
						value: 0,
						text: "篮球"
					},
					{
						value: 1,
						text: "足球"
					},
					{
						value: 2,
						text: "游泳"
					},
				],
			};
		},
		methods: {
			change(e) {
				console.log("e:", e);
			},
			goToPage(page) {
				uni.navigateTo({
					url: page
				})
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

	.select-row {
		padding-bottom: 20px;
		border-bottom: 1px solid #E9E9E9;
	}

	.slot-header {
		display: flex;
		flex-direction: row;
		align-items: center;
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
		}

		.age {
			color: #666;
			font-size: 14px;
			margin-right: 10px;
		}

		.male {
			color: #666;
			font-size: 14px;
			margin-right: 10px;
		}

		.address {
			color: #666;
			font-size: 14px;
		}

		.time {
			margin-left: 10px;
			color: #0E6AB6;
			font-size: 14px;
			margin-right: 10px;
		}

		.work {
			color: #0E6AB6;
			font-size: 14px;
		}
	}

	.slot-image {
		display: block;
		height: 40px;
		width: 40px;
		margin-right: 10px;
		border-radius: 50%;
	}
</style>