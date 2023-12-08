<template>
	<view>
		<simpleNavigation :title="'用户需求录入'"></simpleNavigation>
		<view class="container">
			<view class="tabs">
				<v-tabs v-model="activeTab" fontSize="40rpx" line-color="#0062B3" :lineAnimation="false"
					active-color="#0062B3" :scroll="false" :tabs="['家政', '护理诊疗', '营养餐']" @change="changeTab"></v-tabs>
			</view>
			<swiper class="container-tabs__swiper" :current="swiperCurrent" @animationfinish="animationFinished">
				<swiper-item class="swiper-item">
					<HomeMaking></HomeMaking>
				</swiper-item>
				<swiper-item class="swiper-item">
					<Carework></Carework>
				</swiper-item>
				<swiper-item class="swiper-item">
					<Meal></Meal>
				</swiper-item>
			</swiper>
		</view>
	</view>
</template>

<script>
	import HomeMaking from './homeMaking.vue'
	import Carework from './carework.vue'
	import Meal from './meal.vue'
	export default {
		components: {
			HomeMaking,
			Carework,
			Meal
		},
		data() {
			return {
				activeTab: 0,
				swiperCurrent: 0
			}
		},
		methods: {
			changeTab(index) {
				this.swiperCurrent = index
			},
			animationFinished(e) {
				this.activeTab = e.detail.current
				this.swiperCurrent = e.detail.current
			},
		}
	}
</script>

<style lang="scss" scoped>
	.container {
		padding: 20px;
		font-size: 14px;
		line-height: 24px;
	}

	.container-tabs__swiper {
		padding-top: 20rpx;
		height: calc(100vh - 500rpx);
	}

	/deep/ .checklist-group {
		min-height: 40px;

		.checklist-box {
			height: 40px;
			margin: 0;
			margin-right: 25px;
		}
	}
</style>