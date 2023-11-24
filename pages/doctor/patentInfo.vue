<template>
	<view>
		<simpleNavigation :title="'患者信息'"></simpleNavigation>
		<view class="container">
			<view class="person-info">
				<view class="slot-header">
					<image class="slot-image" src="/static/logo.png"></image>
				</view>
				<view class="slot-body">
					<view>
						<text class="name">张天爱</text>
						<text class="age">37岁</text>
						<text class="male">女</text>
						<text class="address">海淀西苑社区</text>
					</view>
				</view>
			</view>
			<view class="symptom-group">
				<view class="title">
					新的症状
				</view>
				<view class="symptom-text">
					{{newSymptom}}
				</view>
			</view>
			<view class="symptom-group">
				<view class="title">
					新的症状
				</view>
				<view class="symptom-text">
					{{symptomChange}}
				</view>
			</view>
			<view class="symptom-group">
				<view class="title">
					相关文件上传
				</view>
				<view class="symptom-text">
					<uni-grid :column="3" :show-border="false" :square="false">
						<uni-grid-item v-for="(item ,index) in imgList" :index="index" :key="index">
							<view class="grid-item-box">
								<image class="image" :src="item" mode="aspectFill" @tap="previewImage(item)"/>
							</view>
						</uni-grid-item>
					</uni-grid>
				</view>
			</view>
			<button class="primary-btn" @click="goPrescribe">开具处方</button>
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
				newSymptom: '前年10月份时怀孕2个月时前年10月份时怀孕2个月时前年10月份时怀孕2个月时前年10月份时怀孕2个月时',
				symptomChange: '前年10月份时怀孕2个月时前年10月份时怀孕2个月时前年10月份时怀孕2个月时前年10月份时怀孕2个月时',
				imgList: ['/static/c1.png', '/static/c2.png', '/static/c3.png', '/static/c4.png', '/static/c5.png']
			}
		},
		methods: {
			//预览图片
			previewImage(imgUrl) {
				let index = this.imgList.indexOf(imgUrl);
				uni.previewImage({
					current: index,
					urls: this.imgList,
					longPressActions: {
						itemList: ['发送给朋友', '保存图片']
					}
				})
			},
			goPrescribe(id) {
				uni.navigateTo({
					url: '/pages/doctor/prescribe?id='+ id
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

	.person-info {
		display: flex;
		padding-bottom: 20px;
		border-bottom: 1px dashed #E9E9E9;

		.slot-header {
			.slot-image {
				display: block;
				height: 40px;
				width: 40px;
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
			line-height: 40px;

			.name {
				color: #000;
				margin-right: 20px;
				font-size: 16px;
			}

			.age {
				color: #666;
				font-size: 14px;
				margin-right: 20px;
			}

			.male {
				color: #666;
				font-size: 14px;
				margin-right: 20px;
			}

			.address {
				color: #666;
				font-size: 14px;
			}
		}
	}

	.symptom-group {
		padding: 20rpx 10rpx;
		border-bottom: 1px solid #ccc;

		&:nth-last-of-type(1) {
			border-bottom: none;
		}

		.title {
			font-size: 28rpx;
			font-family: bold;
		}

		.symptom-text {
			font-size: 24rpx;
			color: #999;
		}
		.grid-item-box{
			text-align: center;
			.image {
				width: 80px;
				height: 80px;
			}
		}
	}
</style>