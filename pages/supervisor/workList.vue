<template>
	<view>
		<simpleNavigation :title="'个人工作列表'"></simpleNavigation>
		<view class="container">
			<view class="select-row">
				<uni-data-select v-model="value" placeholder="请选择您要筛选的患者或者事件类型" :localdata="range"
					@change="change"></uni-data-select>
			</view>
			<uni-list :border="true">
				<uni-list-item>
					<!-- 自定义 header -->
					<template v-slot:header>
						<view class="slot-header">
							<image class="slot-image" src="/static/logo.png"></image>
							<view class="arrow-group">
								<uni-tag :circle="true" text="已完成" type="success" />
								<image class="arrow" src="/static/arrow.png"></image>
							</view>
							<image class="slot-image" src="/static/logo.png"></image>
						</view>
					</template>
					<!-- 自定义 body -->
					<template v-slot:body>
						<view class="slot-body">
							<view>
								<text class="name">张天爱</text>
							</view>
							<view>
								<text class="time">3月11日</text>
								<text class="work">上门护理</text>
							</view>
						</view>
					</template>
					<template v-slot:footer>
						<view class="slot-footer">
							<button class="btn-phone" @click="phoneCall">
								<uni-icons type="phone" size="24" color="#fff"></uni-icons>
							</button>
							<button class="btn-location" @click="showLocation">
								<uni-icons type="map-pin-ellipse" size="24" color="#fff"></uni-icons>
							</button>
						</view>
					</template>
				</uni-list-item>
				<uni-list-item>
					<!-- 自定义 header -->
					<template v-slot:header>
						<view class="slot-header">
							<image class="slot-image" src="/static/logo.png"></image>
							<view class="arrow-group">
								<uni-tag :circle="true" text="护理中" type="primary" />
								<image class="arrow" src="/static/arrow.png"></image>
							</view>
							<image class="slot-image" src="/static/logo.png"></image>
						</view>
					</template>
					<!-- 自定义 body -->
					<template v-slot:body>
						<view class="slot-body">
							<view>
								<text class="name">张天爱</text>
							</view>
							<view>
								<text class="time">3月11日</text>
								<text class="work">送药</text>
							</view>

						</view>
					</template>
					<template v-slot:footer>
						<view class="slot-footer">
							<button class="btn-phone" @click="phoneCall">
								<uni-icons type="phone" size="24" color="#fff"></uni-icons>
							</button>
							<button class="btn-location" @click="showLocation">
								<uni-icons type="map-pin-ellipse" size="24" color="#fff"></uni-icons>
							</button>
						</view>
					</template>
				</uni-list-item>
			</uni-list>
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
				]
			};
		},
		methods: {
			change(e) {
				console.log("e:", e);
			},
			showLocation() {
				uni.navigateTo({
					url: '/pages/supervisor/viewPath'
				})
			},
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

	.select-row {
		padding-bottom: 20px;
		border-bottom: 1px solid #E9E9E9;
	}

	.slot-header {
		display: flex;
		flex-direction: row;
		align-items: center;

		.arrow-group {
			display: flex;
			padding-right: 8px;
			flex: 1;
			color: #3b4144;
			flex-direction: column;
			justify-content: space-between;
		}

		.arrow {
			width: 100rpx;
			height: 15rpx;
			margin-top: 10rpx;
			transform: rotateY(180deg);
		}

		.slot-image {
			display: block;
			height: 40px;
			width: 40px;
			margin-right: 5px;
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

	.slot-footer {
		display: flex;
		flex-direction: row;
		align-items: center;

		.btn-phone {
			background-color: #CF0000;
			color: #fff;
			width: 30px;
			height: 30px;
			border-radius: 50%;
			line-height: 30px;
			text-align: center;
			padding: 0;
			margin-right: 10rpx;
		}
		
		.btn-location {
			background-color: #0062B4;
			color: #fff;
			width: 30px;
			height: 30px;
			border-radius: 50%;
			line-height: 30px;
			text-align: center;
			padding: 0;
		}
	}
</style>