<template>
	<view>
		<form v-if="!completed" @submit="formSubmit">
			<view class="uni-form-item">
				<label class="uni-form-item__label">选择日期</label>
				<view class="uni-form-item__content">
					<picker class="form-picker" mode="date" :value="nutritionalMealsForm.date" :start="startDate"
						:end="endDate" @change="bindDateChange">
						<view class="uni-input">{{nutritionalMealsForm.date}}</view>
					</picker>
				</view>
			</view>
			<view class="uni-form-item">
				<label class="uni-form-item__label">选择时间</label>
				<view class="uni-form-item__content">
					<picker class="form-picker" mode="time" :value="nutritionalMealsForm.time" start="09:00" end="20:00"
						@change="bindTimeChange">
						<view class="uni-input">{{nutritionalMealsForm.time}}</view>
					</picker>
				</view>
			</view>
			<view class="uni-form-item">
				<label class="uni-form-item__label">选择菜品</label>
				<view class="uni-form-item__content">
					<zxz-uni-data-select :v-model="nutritionalMealsForm.dishes" multiple="true"
						:localdata="menu"></zxz-uni-data-select>
				</view>
			</view>
			<view class="uni-form-item">
				<label class="uni-form-item__label">备注</label>
				<view class="uni-form-item__content">
					<uni-easyinput type="textarea" v-model="nutritionalMealsForm.remarks" placeholder="忌口等特殊要求" />
				</view>
			</view>
			<button form-type="submit" class="primary-btn">保存</button>
		</form>
		<view v-else>
			<view class="image-row">
				<image class="success-image" src="/static/form-success.png" mode="heightFix"></image>
			</view>
			<view class="success-text">营养餐预约已成功提交！</view>
			<view class="grey-text">您还可预约“家政”及“护理诊疗”。</view>
			<button class="primary-btn" @tap="">开始使用</button>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			const currentDate = this.getDate({
				format: true
			})
			return {
				completed: false,
				nutritionalMealsForm: {
					date: currentDate,
					time: '9:00',
					dishes: [],
					remarks: ''
				},
				menu: [{
						value: 0,
						text: "竹报平安（虾仁玉米胡萝卜甜豆）"
					},
					{
						value: 1,
						text: "年年有余（清蒸孔雀鲈鱼）"
					},
					{
						value: 2,
						text: "春色满园（蔬菜水果组合）"
					},
				],
			}
		},
		methods: {
			//获取日期
			getDate(type) {
				const date = new Date();
				let year = date.getFullYear();
				let month = date.getMonth() + 1;
				let day = date.getDate();
				if (type === 'end') {
					year = year + 1;
				}
				month = month > 9 ? month : '0' + month;
				day = day > 9 ? day : '0' + day;
				return `${year}-${month}-${day}`;
			},
			bindDateChange: function(e) {
				this.homemakingForm.date = e.detail.value
			},
			bindTimeChange: function(e) {
				this.homemakingForm.time = e.detail.value
			},
			formSubmit(e) {
				console.log('form发生了submit事件，携带数据为：' + JSON.stringify(e.detail.value))
				var formdata = e.detail.value
				uni.showModal({
					content: '表单数据内容：' + JSON.stringify(formdata),
					showCancel: false
				});
				this.completed = true;
			},
		}
	}
</script>

<style lang="scss" scoped>
	.uni-form-item {
		margin-top: 10px;

		.uni-form-item__label {
			width: 80px;
			text-align: right;
			vertical-align: middle;
			float: left;
			font-size: 14px;
			color: #606266;
			line-height: 40px;
			padding: 0 12px 0 0;
			box-sizing: border-box;
		}

		.uni-form-item__content {
			margin-left: 80px;
			line-height: 40px;
			position: relative;
			font-size: 14px;

			.form-picker {
				border: 1px solid #e5e5e5;
				padding-left: 20rpx;
				border-radius: 4px;
			}

			/deep/ .uni-select {
				height: 40px;
				min-height: 40px;
				box-sizing: content-box;
				width: unset;
			}
		}
	}
</style>