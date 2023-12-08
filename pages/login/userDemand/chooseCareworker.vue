<template>
	<view>
		<simpleNavigation :title="'选择护理员'"></simpleNavigation>
		<view class="container">
			<uni-list :border="true">
				<uni-list-item v-for="item in carewokerList" :key="item.id">
					<!-- 自定义 header -->
					<template v-slot:header>
						<view class="slot-header" @click="showDetail(item)">
							<image class="slot-image" src="/static/logo.png"></image>
						</view>
					</template>
					<!-- 自定义 body -->
					<template v-slot:body>
						<view class="slot-body">
							<view>
								<text class="name">{{item.name}}</text>
								<text class="age">{{item.age}}岁</text>
								<text class="male">{{item.male === 0 ? '男':'女'}}</text>
								<text class="address">{{item.address}}</text>
							</view>
						</view>
					</template>
					<template v-slot:footer>
						<view v-if="checkedList.indexOf(item.id) !== -1" class="slot-footer">
							<uni-icons color="#CF0000" type="checkbox-filled" size="40" @tap="handleToggleCheck(item.id)"></uni-icons>
						</view>
						<view v-else class="slot-footer">
							<uni-icons color="#999" type="checkbox-filled" size="40" @tap="handleToggleCheck(item.id)"></uni-icons>
						</view>
					</template>
				</uni-list-item>
			</uni-list>
			<button class="primary-btn" @tap="">确认</button>
		</view>
		<view class="mask" v-if="showModal">
			<view class="modal">
				<view class="avatar">
					<image class="avatar-img" :src="modalObj.avatar"></image>
					<view class="name">{{modalObj.name}}</view>
				</view>
				<view class="detail">
					{{modalObj.province}}&nbsp;&nbsp;&nbsp;&nbsp;{{modalObj.male === 0 ? '男':'女'}}&nbsp;&nbsp;&nbsp;&nbsp;{{modalObj.age}}岁
				</view>
				<view class="detail">
					技术：{{modalObj.technical}}
				</view>
				<view class="detail">
					性格：{{modalObj.character}}
				</view>
				<view class="detail">
					从业时间：{{modalObj.workingTime}}
				</view>
				<view class="detail">
					备注：{{modalObj.remarks}}
				</view>
				<button class="close-btn" @tap="showModal = false">关闭</button>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				modalObj: {},
				showModal: false,
				checkedList: ['1'],
				carewokerList: [{
					id: '1',
					name: '张天爱',
					age: 37,
					male: 1,
					address: '海淀西苑社区',
					avatar: '/static/logo.png',
					technical: '一级厨师、中级理疗师',
					character: '安静',
					province: '安徽',
					workingTime: '6年',
					remarks: '护理对象为女性，可住家'
				},{
					id: '2',
					name: '张三',
					age: 24,
					male: 0,
					address: '海淀西苑社区',
					avatar: '/static/logo.png',
					technical: '一级厨师',
					character: '暴躁',
					province: '山西',
					workingTime: '半年',
					remarks: '护理对象为女性，可住家'
				}]
			};
		},
		methods: {
			handleToggleCheck(id) {
				let arr = this.checkedList;
				if(arr.indexOf(id) !== -1) {
					arr.splice(arr.indexOf(id), 1)
				} else {
					arr.push(id)
				}
				
			},
			showDetail(item) {
				this.showModal = true;
				this.modalObj = item;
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
	}

	.slot-body {
		display: flex;
		padding-right: 8px;
		flex: 1;
		flex-direction: row;
		align-items: center;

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
	}

	.slot-image {
		display: block;
		height: 40px;
		width: 40px;
		margin-right: 10px;
		border-radius: 50%;
	}
	.slot-footer {
		display: flex;
		flex-direction: row;
		align-items: center;
	}
	
	.mask {
		height: 100%;
		width: 100%;
		background-color: rgba(0, 0, 0, .3);
		position: fixed;
		top: 0;
		bottom: 0;
		z-index: 1001;
		.modal {
			margin-top: 200rpx;
			width: 80%;
			background-color: #fff;
			border-radius: 42rpx;
			margin-left: auto;
			margin-right: auto;
			padding: 40rpx;
			.avatar {
				border-bottom: 1px dashed #e5e5e5;
				text-align: center;
				.avatar-img {
					height: 100rpx;
					width: 100rpx;
					border-radius: 50%;
				}
				.name {
					text-align: center;
					margin: 20rpx 0;
					font-size: 32rpx;
				}
			}
			.detail {
				font-size: 28rpx;
				line-height: 40rpx;
				margin: 20rpx 0;
			}
			.close-btn {
				margin-top: 50rpx;
				border: 1px solid #2478BD;
				border-radius: 46rpx;
				color: #2478BD;
			}
		}
	}
</style>