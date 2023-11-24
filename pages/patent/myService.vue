<template>
	<view>
		<simpleNavigation :title="'我的服务'"></simpleNavigation>
		<view class="container">
			<view class="select-row">
				<uni-data-select v-model="value" placeholder="请选择您要筛选的事件类型" :localdata="range"
					@change="change"></uni-data-select>
			</view>
			<uni-list :border="true">
				<uni-list-item>
					<!-- 自定义 header -->
					<template v-slot:header>
						<view class="slot-header">
							<image class="slot-image" src="/static/logo.png"></image>
							<view class="arrow-group">
								<uni-tag :circle="true" text="已提交" type="success" />
								<image class="arrow" src="/static/arrow.png"></image>
							</view>
							<image class="slot-image" src="/static/logo.png"></image>
						</view>
					</template>
					<!-- 自定义 body -->
					<template v-slot:body>
						<view class="slot-body">
							<view>
								<text class="name">张建国</text>
								<uni-tag :circle="true" text="配送中" type="primary" />
							</view>
							<view>
								<text class="time">3月11日</text>
								<text class="work">营养餐配送</text>
							</view>
						</view>
					</template>
					<template v-slot:footer>
						<view class="slot-footer">
							<button class="btn-rate" @click="goToRating(1)">
								<uni-icons type="star" size="24" color="#fff"></uni-icons>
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
								<uni-tag :circle="true" text="已开方" type="success" />
								<image class="arrow" src="/static/arrow.png"></image>
							</view>
							<image class="slot-image" src="/static/logo.png"></image>
						</view>
					</template>
					<!-- 自定义 body -->
					<template v-slot:body>
						<view class="slot-body">
							<view>
								<text class="name">张护士</text>
								<uni-tag :circle="true" text="已完成" type="success" />
							</view>
							<view>
								<text class="time">3月11日</text>
								<text class="work">送药</text>
							</view>
						</view>
					</template>
					<template v-slot:footer>
						<view class="slot-footer">
						</view>
					</template>
				</uni-list-item>
				<uni-list-item>
					<!-- 自定义 header -->
					<template v-slot:header>
						<view class="slot-header">
							<image class="slot-image" src="/static/logo.png"></image>
							<view class="arrow-group">
								<uni-tag :circle="true" text="已开方" type="success" />
								<image class="arrow" src="/static/arrow.png"></image>
							</view>
							<image class="slot-image" src="/static/logo.png"></image>
						</view>
					</template>
					<!-- 自定义 body -->
					<template v-slot:body>
						<view class="slot-body">
							<view>
								<text class="name">张护士</text>
								<uni-tag :circle="true" text="已预约" type="warning" />
							</view>
							<view>
								<text class="time">3月11日</text>
								<text class="work">送药</text>
							</view>
						</view>
					</template>
					<template v-slot:footer>
						<view class="slot-footer">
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
				]
			};
		},
		methods: {
			change(e) {
				console.log("e:", e); 
			},
			goToRating(id) {
				uni.navigateTo({
					url: '/pages/patent/rating?id=' + id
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
		.btn-rate {
			background-color: #FF5A00;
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