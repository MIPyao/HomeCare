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
				<view class="patent-info">
					<view class="uni-form-item">
						<label class="uni-form-item__label">患者姓名</label>
						<view class="uni-form-item__content">
							<uni-easyinput v-model="form.name"></uni-easyinput>
						</view>
					</view>
					<view class="uni-form-item">
						<label class="uni-form-item__label">年龄</label>
						<view class="uni-form-item__content">
							<uni-easyinput type="number" v-model="form.age"></uni-easyinput>
						</view>
					</view>
					<view class="uni-form-item">
						<label class="uni-form-item__label">性别</label>
						<view class="uni-form-item__content">
							<uni-data-checkbox v-model="form.male" :localdata="maleList" />
						</view>
					</view>
					<view class="uni-form-item">
						<label class="uni-form-item__label">身份证号</label>
						<view class="uni-form-item__content">
							<uni-easyinput v-model="form.identityCode"></uni-easyinput>
						</view>
					</view>
					<view class="uni-form-item">
						<label class="uni-form-item__label">联系方式</label>
						<view class="uni-form-item__content">
							<uni-easyinput v-model="form.phone"></uni-easyinput>
						</view>
					</view>
					<view class="uni-form-item">
						<label class="uni-form-item__label">邮箱</label>
						<view class="uni-form-item__content">
							<uni-easyinput v-model="form.email"></uni-easyinput>
						</view>
					</view>
					<view class="uni-form-item">
						<label class="uni-form-item__label">居住地</label>
						<view class="uni-form-item__content">
							<uni-easyinput v-model="form.address"></uni-easyinput>
						</view>
					</view>
					<view class="uni-form-item">
						<label class="uni-form-item__label">体重(/KG)</label>
						<view class="uni-form-item__content">
							<uni-easyinput type="number" v-model="form.weight"></uni-easyinput>
						</view>
					</view>
					<view class="uni-form-item">
						<label class="uni-form-item__label">身高(/CM)</label>
						<view class="uni-form-item__content">
							<uni-easyinput type="number" v-model="form.height"></uni-easyinput>
						</view>
					</view>
				</view>
				<view class="title" style="text-align: center;">
					详细问诊病情
				</view>
				<view class="title">
					（一）、寒热情况
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">1、恶寒</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.ehan" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">2、发热</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.fare" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="title">
					（二）、汗出情况
				</view>
				<view class="uni-form-item">
					<uni-data-select v-model="form.hanchu" :localdata="yesNoList"></uni-data-select>
				</view>
				<view class="title">
					（三）、疼痛情况
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">1、疼痛部位</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.tengtongbuwei" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">2、疼痛性质</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.tengtongxingzhi" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="title">
					（四）、饮食、口味情况
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">1、饮食</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.yinshi" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">2、口味</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.kouwei" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">3、口渴</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.kouke" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">4、口感</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.kougan" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="title">
					（五）、二便情况
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">1、大便</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.dabian" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">2、小便</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.xiaobian" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="title">
					（六）、睡眠情况
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">1、失眠</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.shimian" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">2、晨醒后</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.chenxinghou" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">3、嗜睡</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.shishui" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="title">
					（七）、劳逸、情志情况
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">1、劳逸</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.laoyi" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">2、情志</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.qingzhi" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="title">
					（八）、舌诊情况
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">1、舌体</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.sheti" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">2、舌质</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.shezhi" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">3、舌苔</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.shetai" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="title">
					（九）、发病规律情况
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">1、规律情况</label>
					<view class="uni-form-item__content">
						<uni-data-select v-model="form.guilvqingkuang" :localdata="yesNoList"></uni-data-select>
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__label">2、其他规律</label>
					<view class="uni-form-item__content">
						<uni-easyinput type="text" v-model="form.qitaguilv" />
					</view>
				</view>
				<view class="title">
					（十）、服用剂数
				</view>
				<view class="uni-form-item">
					<uni-easyinput type="number" v-model="form.fuyongjishu"></uni-easyinput>
				</view>
				<view class="title">
					（十一）、实际服药时间
				</view>
				<view class="uni-form-item">
					<uni-easyinput v-model="form.shijifuyaoshijian"></uni-easyinput>
				</view>
				<view class="title">
					（十二）、药的味道
				</view>
				<view class="uni-form-item">
					<uni-data-checkbox v-model="form.yaodeweidao" :localdata="yaodeweidaoList" />
				</view>
				<view class="title">
					（十三）、描述
				</view>
				<view class="uni-form-item">
					<uni-easyinput v-model="form.miaoshu"></uni-easyinput>
				</view>
				<view class="title">
					（十四）、症状变化
				</view>
				<view class="uni-form-item">
					<uni-easyinput type="textarea" v-model="form.zhengzhuangbianhua"></uni-easyinput>
				</view>
				<view class="title">
					（十五）、新的症状
				</view>
				<view class="uni-form-item">
					<uni-easyinput type="textarea" v-model="form.xindezhengzhuang"></uni-easyinput>
				</view>
				<view class="title">
					（十六）、复诊相关文件
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__lglabel">舌部照片</label>
					<view class="uni-form-item__file">
						<uni-file-picker v-model="form.tongue" fileMediatype="image" mode="grid" :limit="1"
							@select="select" @progress="progress" @success="success" @fail="fail"
							:image-styles="imageStyles" />
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__lglabel">面部照片</label>
					<view class="uni-form-item__file">
						<uni-file-picker v-model="form.face" fileMediatype="image" mode="grid" :limit="1"
							@select="select" @progress="progress" @success="success" @fail="fail"
							:image-styles="imageStyles" />
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__lglabel">全身正面照片</label>
					<view class="uni-form-item__file">
						<uni-file-picker v-model="form.front" fileMediatype="image" mode="grid" :limit="1"
							@select="select" @progress="progress" @success="success" @fail="fail"
							:image-styles="imageStyles" />
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__lglabel">全身侧面照片</label>
					<view class="uni-form-item__file">
						<uni-file-picker v-model="form.side" fileMediatype="image" mode="grid" :limit="1"
							@select="select" @progress="progress" @success="success" @fail="fail"
							:image-styles="imageStyles" />
					</view>
				</view>
				<view class="uni-form-item">
					<label class="uni-form-item__lglabel">近期检查单</label>
					<view class="uni-form-item__file">
						<uni-file-picker v-model="form.checklist" limit="5" file-mediatype="all"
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
				form: {
					name: '',
					age: null,
					male: 0,
					identityCode: '',
					phone: '',
					email: '',
					address: '',
					weight: null,
					height: null,
					ehan: '',
					fare: '',
					hanchu: '',
					tengtongbuwei: '',
					tengtongxingzhi: '',
					yinshi: '',
					kouwei: '',
					kouke: '',
					kougan: '',
					dabian: '',
					xiaobian: '',
					shimian: '',
					chenxinghou: '',
					shishui: '',
					laoyi: '',
					qingzhi: '',
					sheti: '',
					shezhi: '',
					shetai: '',
					guilvqingkuang: '',
					qitaguilv: '',
					fuyongjishu: null,
					shijifuyaoshijian: '',
					yaodeweidao: 0,
					miaoshu: '',
					zhengzhuangbianhua: '',
					xindezhengzhuang: '',
					tongue: [],
					face: [],
					front: [],
					side: [],
					checklist: []
				},
				msgType: 'success',
				messageText: '',
				imageStyles: {
					"height": 60, // 边框高度
					"width": 60, // 边框宽度
				},
				yaodeweidaoList: [{
					value: 0,
					text: "喜欢"
				}, {
					value: 1,
					text: "讨厌"
				}, {
					value: 2,
					text: "一般"
				}],
				yesNoList: [{
						value: '无',
						text: '无'
					},
					{
						value: '有',
						text: '有'
					}
				],
				maleList: [{
					value: 0,
					text: '男'
				}, {
					value: 1,
					text: '女'
				}],
			}
		},
		methods: {
			formSubmit() {
				console.log(this.form)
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
	
	.patent-info {
		.uni-form-item {
		
			.uni-form-item__label {
				text-align: right;
				color: #5FB6D8;
			}
			
		}
	}

	.uni-form-item {
		margin-top: 10px;

		.uni-form-item__label {
			width: 100px;
			text-align: left;
			vertical-align: middle;
			float: left;
			font-size: 14px;
			color: #606266;
			line-height: 40px;
			padding: 0 12px 0 0;
			box-sizing: border-box;
		}

		.uni-form-item__content {
			margin-left: 100px;
			line-height: 40px;
			position: relative;
			font-size: 14px;
			
			/deep/ .checklist-group {
				min-height: 40px;
				
				.checklist-box {
					height: 40px;
					margin: 0;
					margin-right: 25px;
				}
			}
		}

		.uni-form-item__lglabel {
			width: 120px;
			text-align: left;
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