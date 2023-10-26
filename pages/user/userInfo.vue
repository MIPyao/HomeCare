<template>
	<view>
		<view class="slogan">
			<view class="title">
				<text>用户信息录入</text>
			</view>
		</view>
		<view class="container">
			<uni-forms :label-width="'80px'" :modelValue="formData">
				<view class="choose-avatar">
					<uni-file-picker v-model="formData.avatar" disable-preview :del-icon="false" return-type="object" :imageStyles="imageStyles"
						file-mediatype="image">选择头像</uni-file-picker>
				</view>
				<uni-forms-item label="微信昵称" name="nickname">
					<uni-easyinput type="text" v-model="formData.nickname" placeholder="微信昵称" />
				</uni-forms-item>
				<uni-forms-item label="姓名" name="name">
					<uni-easyinput type="text" v-model="formData.name" placeholder="请输入姓名" />
				</uni-forms-item>
				<uni-forms-item label="联系电话" name="phone">
					<uni-easyinput type="text" v-model="formData.phone" placeholder="请输入联系电话" />
				</uni-forms-item>
				<uni-forms-item label="年龄" name="age">
					<uni-easyinput type="text" v-model="formData.age" placeholder="请输入年龄" />
				</uni-forms-item>
				<uni-forms-item label="性别" name="sex">
					<uni-data-checkbox v-model="formData.sex" :localdata="sexs" />
				</uni-forms-item>

				<uni-forms-item label="详细地址" name="address">
					<uni-easyinput type="text" v-model="formData.address" placeholder="详细地址" />
				</uni-forms-item>
				<button form-type="submit" class="primary-btn">保存</button>
			</uni-forms>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				sexs: [{
					text: '男',
					value: '男'
				}, {
					text: '女',
					value: '女'
				}],
				formData: {
					avatar: {},
					nickname: '',
					name: '',
					phone: '',
					age: null,
					sex: '',
					address: ''
				},
				imageStyles: {
					width: 100,
					height: 100,
					border: {
						radius: '50%'
					}
				},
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

	.slogan {
		width: 100%;
		height: 80px;
		background: linear-gradient(90deg, #0061B2, #009BB7, #00B39E);

		.title {
			text-align: center;
			font-size: 20px;
			color: #fff;
			line-height: 80px;
		}
	}
	
	.choose-avatar {
		margin: 20px 0;
		position: relative;
		height: 100px;
		/deep/.uni-file-picker {
			margin-left: -50px;
			left: 50%;
			position: absolute;
		}
	}
</style>