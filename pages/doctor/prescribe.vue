<template>
	<view>
		<simpleNavigation :title="'开具处方'"></simpleNavigation>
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
			<form @submit="formSubmit">
				<view class="uni-form-item">
					<zxz-uni-data-select filterable v-model="form.prescription" :localdata="prescriptionList" placeholder="查询选择经方"
						@change="choosePrescription"></zxz-uni-data-select>
				</view>
				<view class="uni-form-item" v-for="item in form.medicineList" :key="item.value">
					<view class="medicineTitle">
						<zxz-uni-data-select filterable v-model="item.value" placeholder="查询选择药品"
							:localdata="allMedicine"></zxz-uni-data-select>
					</view>
					<view class="medicineWeight">
						<uni-easyinput type="number" v-model="item.weight" placeholder="重量"></uni-easyinput>
					</view>
					<view class="medicineUnit">
						<zxz-uni-data-select v-model="item.unit" placeholder="单位" :localdata="unitList"
							:clear="false"></zxz-uni-data-select>
					</view>
				</view>
				<view class="add-item" @tap="addItem">
					<uni-icons color="#0062B2" size="30" type="plus" style="vertical-align: middle;"/>			
					增加处方项</view>
				<button form-type="submit" class="primary-btn">下一步</button>
			</form>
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
				form: {
					prescription: null,
					medicineList: [],
				},
				prescriptionList: [{
						value: 0,
						detail: [{
								value: 0,
								text: '当归',
								unit: '克',
								weight: 3
							},
							{
								value: 1,
								text: '川连',
								unit: '克',
								weight: 6
							}
						],
						text: "处方A",
					},
					{
						value: 1,
						detail: [{
								value: 0,
								text: '当归',
								unit: '克',
								weight: 3
							},
							{
								value: 1,
								text: '川连',
								unit: '克',
								weight: 6
							},
							{
								value: 3,
								text: '香豉',
								unit: '克',
								weight: 5
							}
						],
						text: "处方B",
					},
					{
						value: 2,
						detail: [{
							value: 2,
							text: '芦根',
							unit: '克',
							weight: 12
						}],
						text: "处方C"
					},
				],
				allMedicine: [{
					value: 0,
					text: '当归',
				}, {
					value: 1,
					text: '川连',
				}, {
					value: 2,
					text: '芦根',
				}, {
					value: 3,
					text: '香豉',
				}],
				unitList: [{
					value: '克',
					text: '克'
				},{
					value: '两',
					text: '两'
				},]
			}
		},
		methods: {
			choosePrescription(e) {
				this.form.medicineList = e.detail;
			},
			addItem() {
				this.form.medicineList.push([])
			},
			formSubmit() {
				uni.navigateTo({
					url: '/pages/doctor/choosePharmacy'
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

	.uni-form-item {
		margin-top: 10px;

		/deep/ .uni-select {
			height: 40px;
			min-height: 40px;
			box-sizing: content-box;
			width: unset;
		}

		.form-picker {
			border: 1px solid #e5e5e5;
			padding-left: 20rpx;
			border-radius: 4px;
		}

		.medicineTitle {
			display: inline-block;
			line-height: 40px;
			position: relative;
			font-size: 24rpx;
			width: 50%;
			vertical-align: top;
		}

		.medicineWeight {
			display: inline-block;
			line-height: 36px;
			position: relative;
			font-size: 24rpx;
			width: 30%;
			vertical-align: top;

			/deep/.uni-easyinput__content-input {
				height: 40px;
			}
		}

		.medicineUnit {
			display: inline-block;
			line-height: 40px;
			position: relative;
			font-size: 24rpx;
			width: 20%;
			vertical-align: top;
		}
	}
	
	.add-item {
		text-align: right;
		color: #0062B2;
		font-size: 28rpx;
		margin-top: 20rpx;
	}
</style>