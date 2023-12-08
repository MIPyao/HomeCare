<template>
	<view>
		<form v-if="!completed" @submit="formSubmit">
			<view class="uni-form-item">
				<label class="uni-form-item__label">护理时间</label>
				<view class="uni-form-item__content">
					<picker class="form-picker" mode="date" :value="form.careworkDate" :start="startDate"
						:end="endDate" @change="bindCareworkDateChange">
						<view class="uni-input">{{form.careworkDate}}</view>
					</picker>
				</view>
			</view>
			<view class="uni-form-item">
				<label class="uni-form-item__label">护理项目</label>
				<view class="uni-form-item__content">
					<zxz-uni-data-select :v-model="form.carework" multiple="true"
						:localdata="careworkList"></zxz-uni-data-select>
				</view>
			</view>
			<view class="uni-form-item">
				<label class="uni-form-item__label">诊疗时间</label>
				<view class="uni-form-item__content">
					<picker class="form-picker" mode="date" :value="form.consultationDate" :start="startDate"
						:end="endDate" @change="bindConsultationDateChange">
						<view class="uni-input">{{form.consultationDate}}</view>
					</picker>
				</view>
			</view>
			<view class="uni-form-item">
				<label class="uni-form-item__label">诊疗内容</label>
				<view class="uni-form-item__content">
					<zxz-uni-data-select :v-model="form.consultation" multiple="true"
						:localdata="careworkList"></zxz-uni-data-select>
				</view>
			</view>
			<view class="uni-form-item">
				<label class="uni-form-item__label">备注</label>
				<view class="uni-form-item__content">
					<uni-easyinput type="textarea" v-model="form.remarks" placeholder="既往病史或过敏史" />
				</view>
			</view>
			<button form-type="submit" class="primary-btn">保存</button>
		</form>
		<view v-else>
			<view class="image-row">
				<image class="success-image" src="/static/form-success.png" mode="heightFix"></image>
			</view>
			<view class="success-text">护理诊疗预约已成功提交！</view>
			<view class="grey-text">您还可预约“家政”及“营养餐”。</view>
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
				form: {
					careworkDate: currentDate,
					carework: [],
					consultationDate: currentDate,
					consultation: [],
					remarks: ''
				},
				careworkList: [
					{ value: 0, text: "针灸" },
					{ value: 1, text: "推拿" },
					{ value: 2, text: "拔罐" },
				],
				consultationList: [
					{ value: 0, text: "针灸" },
					{ value: 1, text: "手术" },
					{ value: 2, text: "放疗" },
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
			bindCareworkDateChange: function(e) {
				this.form.careworkDate = e.detail.value
			},
			bindConsultationDateChange: function(e) {
				this.form.consultationDate = e.detail.value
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