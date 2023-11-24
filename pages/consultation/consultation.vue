<template>
	<view>
		<simpleNavigation :title="'预约诊疗'"></simpleNavigation>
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
				<view class="title" style="text-align: center;">
					详细问诊病情
				</view>
				<view class="title">
					（一）、寒热情况
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">1、恶寒</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="eh" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">2、发热</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="fr" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="title">
					（二）、汗出情况
				</view>
				<view class="uni-form-item">
					<uni-data-select v-model="hc" :localdata="yesNoList"></uni-data-select>
				</view>
				<view class="title">
					（十六）、复诊相关文件
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__lglabel">舌部照片</label>
					<view class="uni-form-item__file">
						<uni-file-picker v-model="tongue" fileMediatype="image" mode="grid" :limit="1" @select="select"
							@progress="progress" @success="success" @fail="fail" :image-styles="imageStyles" />
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__lglabel">面部照片</label>
					<view class="uni-form-item__file">
						<uni-file-picker v-model="face" fileMediatype="image" mode="grid" :limit="1" @select="select"
							@progress="progress" @success="success" @fail="fail" :image-styles="imageStyles" />
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__lglabel">全身正面照片</label>
					<view class="uni-form-item__file">
						<uni-file-picker v-model="front" fileMediatype="image" mode="grid" :limit="1" @select="select"
							@progress="progress" @success="success" @fail="fail" :image-styles="imageStyles" />
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__lglabel">全身侧面照片</label>
					<view class="uni-form-item__file">
						<uni-file-picker v-model="side" fileMediatype="image" mode="grid" :limit="1" @select="select"
							@progress="progress" @success="success" @fail="fail" :image-styles="imageStyles" />
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__lglabel">近期检查单</label>
					<view class="uni-form-item__file">
						<uni-file-picker v-model="checklist" limit="5" file-mediatype="all"
							title="最多选择5个文件"></uni-file-picker>
					</view>
				</view>

				<button form-type="submit" class="primary-btn">保存</button>
			</form>

		</view>
		<view>
			<!-- 提示信息弹窗 -->
			<uni-popup ref="message" type="center">
				<uni-popup-message :type="msgType" :message="messageText" :duration="2000"></uni-popup-message>
			</uni-popup>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				msgType: 'success',
				messageText: '',
				imageStyles: {
					"height": 60, // 边框高度
					"width": 60, // 边框宽度
				},
				hc: '',
				fr: '',
				eh: '',
				yesNoList: [{
						value: '无',
						text: '无'
					},
					{
						value: '有',
						text: '有'
					}
				],
				tongue: [],
				face: [],
				front: [],
				side: [],
				checklist: []
			}
		},
		methods: {
			formSubmit() {
				this.msgType = 'success'
				this.messageText = '提交成功'
				this.$refs.message.open();
			},
			// 获取上传状态
			select(e) {
				console.log('选择文件：', e)
			},
			// 获取上传进度
			progress(e) {
				console.log('上传进度：', e)
			},

			// 上传成功
			success(e) {
				console.log('上传成功')
			},

			// 上传失败
			fail(e) {
				console.log('上传失败：', e)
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

	.title {
		font-size: 18px;
		color: #5FB6D8;
		margin-top: 10px;
	}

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
		}

		.uni-form-item__lglabel {
			width: 120px;
			text-align: right;
			vertical-align: middle;
			float: left;
			font-size: 14px;
			color: #5FB6D8;
			line-height: 60px;
			padding: 0 12px 0 0;
			box-sizing: border-box;
		}

		.uni-form-item__file {
			margin-left: 120px;
			line-height: 60px;
			position: relative;
			font-size: 14px;
		}

		/deep/.uni-form-item__file .uni-file-picker__header {
			padding-top: 0;
		}
	}
</style>