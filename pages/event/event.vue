<template>
	<view>
		<simpleNavigation :title="'待处理事件'"></simpleNavigation>
		<view class="container">
			<view class="person-info">
				<view class="slot-header">
					<image class="slot-image" src="/static/logo.png"></image>
				</view>
				<view class="slot-body" @click="goToPage('/pages/index/index')">
					<view>
						<text class="name">张天爱</text>
						<text class="age">37岁</text>
						<text class="male">女</text>
					</view>
					<view>
						<text class="address">海淀西苑社区</text>
					</view>
				</view>
			</view>
			<view v-for="(item,index) in eventList" :key="item.id" class="event-list">
				<ul>
					<li>
						<span class="list-key">时间：</span>
						<span class="list-value">{{item.time}}</span>
					</li>
					<li>
						<span class="list-key">项目：</span>
						<span class="list-value">{{item.name}}</span>
					</li>
					<li>
						<span class="list-key">状态：</span>
						<span class="list-value" v-if="item.status === 2">复诊</span>
						<span class="list-value" v-if="item.status === 1">已完成</span>
						<span class="list-value" v-if="item.status === 0">待完成</span>
					</li>
					<li>
						<span class="list-key">责任护士：</span>
						<span class="list-value">{{item.nurse}}</span>
					</li>
					<li v-if="item.doctor">
						<span class="list-key">责任医生：</span>
						<span class="list-value">{{item.doctor}}</span>
					</li>
				</ul>
				<view class="check-btn" :class="{'checked': checkedIndex === index}" @click="checkedIndex = index">
					<uni-icons type="checkmarkempty" size="20" color="#fff"></uni-icons>
				</view>
			</view>
			<view class="uni-btn-v">
				<button class="primary-btn">确&nbsp;&nbsp;认</button>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				checkedIndex: null,
				eventList: [{
						id: 1,
						name: '营养餐配送',
						status: 1,
						time: '2023年3月11日14:00',
						nurse: '赵护士',
						doctor: null
					},
					{
						id: 2,
						name: '药品配送',
						status: 0,
						time: '2023年3月11日14:00',
						nurse: '赵护士',
						doctor: '李大夫'
					},
					{
						id: 3,
						name: '针灸治疗',
						status: 2,
						time: '2023年3月11日14:00',
						nurse: '赵护士',
						doctor: '李大夫'
					},
					{
						id: 4,
						name: '复诊开方',
						status: 2,
						time: '2023年3月11日14:00',
						nurse: '赵护士',
						doctor: '李大夫'
					}
				]
			}
		},
		onLoad: function(option) {
			this.uid = option.uid;
			this.type = option.type;
		},
		methods: {
			getList() {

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
				height: 60px;
				width: 60px;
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

			.name {
				color: #000;
				margin-right: 20px;
				font-size: 20px;
			}

			.age {
				color: #666;
				font-size: 20px;
				margin-right: 20px;
			}

			.male {
				color: #666;
				font-size: 20px;
				margin-right: 20px;
			}

			.address {
				color: #666;
				font-size: 20px;
			}

		}
	}

	.event-list {
		padding: 20px 50px 20px 0;
		position: relative;
		border-bottom: 1px dashed #E9E9E9;
		
		ul li {
			line-height: 30px;

			.list-key {
				font-size: 20px;
				color: #666;

				&:before {
					content: '';
					display: inline-block;
					width: 8px;
					height: 8px;
					border-radius: 50%;
					background-color: #00B39E;
					margin-right: 10px;
					vertical-align: middle;
				}
			}

			.list-value {
				font-size: 20px;
			}
		}

		.check-btn {
			position: absolute;
			right: 0;
			top: 50%;
			margin-top: -20px;
			vertical-align: middle;
			background-color: #ccc;
			width: 30px;
			height: 30px;
			border-radius: 50%;
			text-align: center;
			line-height: 30px;

			&.checked {
				background-color: #CF0000;
			}
		}
	}
</style>