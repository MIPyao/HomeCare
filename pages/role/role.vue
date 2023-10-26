<template>
	<view>
		<view class="slogan">
			<view class="slogan-sub-text">
				<text>省心的护理、专业的诊疗</text>
			</view>
		</view>
		<view class="container">
			<view class="center-text">
				<text>用户选择</text>
				<view>
					<view class="uni-btn-v">
						<button v-for="item in roleList" :key="roleList.value" class="primary-btn" @click="handleClick(item.value)" >{{item.name}}</button>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				roleList: [{
					name: "患者用户",
					value: 1
				},{
					name: "护士用户",
					value: 2
				},{
					name: "医生用户",
					value: 3
				},{
					name: "监管用户",
					value: 4
				},{
					name: "中医健康养老管理员",
					value: 5
				}]
			}
		},
		methods: {
			handleClick: function(role) {
				console.log('点击事件，携带数据为：' + role)
		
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

	.slogan {
		width: 100%;
		height: 260px;
		background: linear-gradient(90deg,#0061B2,#009BB7,#00B39E);
		.slogan-sub-text {
			text-align: center;
			font-size: 16px;
			color: #eee;
		}
	}

	.center-text {
		text-align: center;
		font-size: 20px;
		color: #4A4A4A;
		letter-spacing: 1px;
	}
</style>