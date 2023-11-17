<template>
	<view>
		<simpleNavigation :title="name"></simpleNavigation>
		<scroll-view class="chat" scroll-y="true" :scroll-with-animation="!showLoading" :scroll-into-view="scrollToView" @scrolltoupper="nextPage()">
			<view class="container">
				<view class="avatar-row">
					<image class="slot-image" src="/static/logo.png" />
					西苑社区{{name}}正在跟您沟通
				</view>
				<view class="chat-main" :style="{paddingBottom: chatKeyboardHeight + 'px'}">
					<view class="loading" v-if="showLoading">
						<image :animation="animationData" class="loading-img" src="/static/loading.png"></image>
					</view>
					<view class="chat-ls" v-for="(item,index) in msgList" :key="index" :id="'msg'+ (index + 1)">
						<view class="chat-time">{{item.time}}</view>
						<view class="msg-m msg-left" v-if="item.id !== 'b'">
							<view class="message">
								<!-- 文字 -->
								<view class="msg-text" v-if="item.type == 0">{{item.message}}</view>
								<!-- 图片 -->
								<image class="msg-image" v-if="item.type == 1" :src="item.message"
									:style="{ width:item.width + 'px', height:item.height + 'px'}"
									@tap="previewImage(item.message)" mode="widthFix" />
								<!-- 音频 -->
								<view class="msg-text voice" v-if="item.type == 2" @tap="playVoice(item.message.voice)"
									:style="{width: item.message.time*4 + 'px'}">
									<image class="voice-img" src="/static/logo.png" />
									{{item.message.time}}″
								</view>
								<!-- 位置 -->
								<view class="msg-map" v-if="item.type == 3" @tap="openLocation(item.message)">
									<view class="map-name">
										{{item.message.name}}
									</view>
									<view class="map-address">
										{{item.message.address}}
									</view>
									<view class="map-container">
										<map class="map" :latitude="item.message.latitude"
											:longitude="item.message.longitude"
											:markers="covers(item.message.latitude, item.message.longitude)"
											:enable-scroll="false" :enable-zoom="false">
										</map>
										<!-- 覆盖iOS点击不到map的bug -->
										<cover-view class="map-cover"
											@tap.stop="openLocation(item.message)"></cover-view>
									</view>
								</view>
							</view>
						</view>
						<view class="msg-m msg-right" v-else>
							<view class="message">
								<view class="msg-text" v-if="item.type == 0">{{item.message}}</view>
								<image class="msg-image" v-if="item.type == 1" :src="item.message"
									:style="{ width:item.width + 'px', height:item.height + 'px'}"
									@tap="previewImage(item.message)" mode="widthFix" />
								<view class="msg-text voice" v-if="item.type == 2" @tap="playVoice(item.message.voice)"
									:style="{width: item.message.time*4 + 'px'}">
									{{item.message.time}}″
									<image class="voice-img" src="/static/logo.png" />
								</view>
								<view class="msg-map" v-if="item.type == 3" @tap="openLocation(item.message)">
									<view class="map-name">
										{{item.message.name}}
									</view>
									<view class="map-address">
										{{item.message.address}}
									</view>
									<view class="map-container">
										<map class="map" :latitude="item.message.latitude"
											:longitude="item.message.longitude"
											:markers="covers(item.message.latitude, item.message.longitude)"
											:enable-scroll="false" :enable-zoom="false">
										</map>
										<!-- 覆盖iOS点击不到map的bug -->
										<cover-view class="map-cover"
											@tap.stop="openLocation(item.message)"></cover-view>
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
			</view>
		</scroll-view>
		<chatKeyboard @handleSend="handleSend" @getHeight="getChatKeyboardHeight"></chatKeyboard>
	</view>
</template>

<script>
	const innerAudioContext = uni.createInnerAudioContext();
	import chatKeyboard from '../../components/chatKeyboard/chatKeyboard.vue';
	export default {
		components: {
			chatKeyboard
		},
		data() {
			return {
				animationData: [],
				msgList: [{
						id: 'a',
						message: {
							name: '天安门城楼售票处',
							address: '东长安街天安门城楼内',
							latitude: 39.909473,
							longitude: 116.39730899999999
						},
						type: 3, //0文字，1图片链接，2音频链接，3位置
						time: new Date(),
					}, {
						id: 'b',
						message: {
							name: '天安门城楼售票处',
							address: '东长安街天安门城楼内',
							latitude: 39.909473,
							longitude: 116.39730899999999
						},
						type: 3, //0文字，1图片链接，2音频链接，3位置
						time: new Date(),
					}, {
						id: 'b',
						message: {
							voice: 'b',
							time: 20,
						},
						type: 2, //0文字，1图片链接，2音频链接，3位置
						time: new Date(),
					}, {
						id: 'a',
						message: {
							voice: 'a',
							time: 60,
						},
						type: 2, //0文字，1图片链接，2音频链接
						time: new Date(),
					}, {
						id: 'a',
						message: '你好你好1',
						type: 0, //0文字，1图片链接，2音频链接
						time: new Date() - 1000,
					},
					{
						id: 'a',
						message: 'ababababababababababababababababababababababababababababab',
						type: 0, //0文字，1图片链接，2音频链接
						time: new Date() - 1000 * 16
					},
					{
						id: 'b',
						message: '3',
						type: 0, //0文字，1图片链接，2音频链接
						time: new Date() - 1000 * 60
					},
					{
						id: 'a',
						message: '/static/uni.png',
						type: 1, //0文字，1图片链接，2音频链接
						time: new Date() - 1000 * 60 * 57
					},
					{
						id: 'a',
						message: '/static/c1.png',
						type: 1, //0文字，1图片链接，2音频链接
						time: new Date() - 1000 * 60 * 60
					},
					{
						id: 'b',
						message: '/static/logo_2.png',
						type: 1, //0文字，1图片链接，2音频链接
						time: new Date() - 1000 * 60 * 60 * 24
					}
				],
				scrollToView: '',
				imgMsgList: [],
				chatKeyboardHeight: '81',
				currentPage: 1,
				loading: null,
				showLoading: false,
				name: '',
				id: null
			};
		},
		onLoad(option) {
			//测试
			this.name = option.name;
			this.id = option.id;
			this.getMsg(this.currentPage);
		},
		onReady() {},
		computed: {
			//获取1px是多少rpx
			responsiveRatio() {
				const system = uni.getSystemInfoSync();
				return system.windowWidth / 750
			}
		},
		methods: {
			//滑动到顶部加载下一页
			nextPage() {
				this.showLoading = true;
				this.currentPage++;
				this.getMsg(this.currentPage);
				
				let animation = uni.createAnimation({
					duration: 1000,
					timingFunction: 'step-start',
				})

				this.animation = animation;

				let i = 1;
				this.loading = setInterval(function() {
					animation.rotate(i*30).step()
					this.animationData = animation.export()
					i++
				}.bind(this), 100)
			},
			//打开位置
			openLocation(location) {
				uni.openLocation({
					latitude: location.latitude,
					longitude: location.longitude,
					name: location.name,
					address: location.address
				});
			},
			//地图标点位置
			covers(latitude, longitude) {
				return [{
					id: 1,
					width: 16,
					height: 24,
					latitude: latitude,
					longitude: longitude,
					iconPath: '/static/location.png'
				}]
			},
			//设置图片大小
			setImageSize(item) {
				uni.getImageInfo({
					src: item.message,
					success: (image) => {
						if (image.width / this.responsiveRatio < 400) {
							this.$set(item, 'width', image.width)
							this.$set(item, 'height', image.height)
						}
					}
				})
			},
			//预览图片
			previewImage(imgUrl) {
				let index = this.imgMsgList.indexOf(imgUrl);
				uni.previewImage({
					current: index,
					urls: this.imgMsgList,
					longPressActions: {
						itemList: ['发送给朋友', '保存图片']
					}
				})
			},
			//播放音频
			playVoice(src) {
				innerAudioContext.src = src;
				innerAudioContext.play();
			},
			//获取消息
			getMsg(page) {
				setTimeout(()=> {
					this.msgList.forEach(item => {
						if (item.type === 1) { //图片消息
							this.imgMsgList.unshift(item.message);
							this.setImageSize(item);
						}
					})
					this.msgList.reverse();
					this.$nextTick(function() {
						this.scrollToView = 'msg' + this.msgList.length;
					})
					clearInterval(this.loading);
					this.showLoading = false;
				}, 1000)
			},
			//发送内容
			handleSend(msgObj) {
				let data = {
					id: 'b',
					message: msgObj.message,
					type: msgObj.type, //0文字，1图片链接，2音频链接
					time: new Date().getTime()
				};
				this.msgList.push(data);
				if (data.type === 1) { //图片消息
					this.imgMsgList.push(data.message);
					this.setImageSize(data);
				}
				this.$nextTick(function() {
					this.scrollToView = 'msg' + this.msgList.length;
				})
			},
			//输入框高度
			getChatKeyboardHeight(height) {
				this.chatKeyboardHeight = height;
				this.scrollToBottom();
			},
			//滚动到底部
			scrollToBottom() {
				this.scrollToView = '';
				this.$nextTick(function() {
					this.scrollToView = 'msg' + this.msgList.length;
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

	.slogan {
		width: 100%;
		height: 80px;
		background: linear-gradient(90deg, #0061B2, #009BB7, #00B39E);
		position: relative;

		.title {
			text-align: center;
			font-size: 20px;
			color: #fff;
			line-height: 80px;
		}
	}

	.avatar-row {
		display: flex;
		line-height: 40px;
		font-size: 28rpx;

		.slot-image {
			width: 40px;
			height: 40px;
			border-radius: 50%;
			margin-right: 5px;
		}
	}

	.chat {
		width: 100%;
		height: calc(100vh - 155rpx);

		.chat-main {
			padding-bottom: 20rpx;
			display: flex;
			flex-direction: column;

			.loading {
				text-align: center;

				.loading-img {
					width: 60rpx;
					height: 60rpx;
				}
			}

			.chat-ls {
				margin: 20rpx;
				padding-bottom: 20rpx;

				.chat-time {
					font-size: 24rpx;
					color: #ccc;
					text-align: center;
					padding: 20rpx 0;
				}

				.msg-m {
					display: flex;

					.message {
						position: relative;
						max-width: 640rpx;
						flex: none;

						.msg-text {
							padding: 18rpx 24rpx;
							font-size: 28rpx;
							line-height: 44rpx;
							word-break: break-all;
							word-wrap: break-word;
							white-space: normal;

							&.voice {
								min-width: 80rpx;
								max-width: 400rpx;

								.voice-img {
									width: 28rpx;
									height: 36rpx;
									vertical-align: text-top;
								}
							}
						}

						.msg-image {
							border-radius: 20rpx;
							max-width: 640rpx;
							vertical-align: top;
							z-index: 2;
							position: relative;
							padding: 8rpx;
						}

						.msg-map {
							background: #fff;
							width: 480rpx;
							border-radius: 20rpx;
							overflow: hidden;

							.map-name {
								font-size: 28rpx;
								line-height: 44rpx;
								padding: 18rpx 24rpx 0 24rpx;
								display: -webkit-box;
								-webkit-box-orient: vertical;
								-webkit-line-clamp: 1;
								overflow: hidden;
							}

							.map-address {
								font-size: 24rpx;
								color: #666;
								padding: 0 24rpx;
								display: -webkit-box;
								-webkit-box-orient: vertical;
								-webkit-line-clamp: 1;
								overflow: hidden;
							}

							.map-container {
								margin-top: 8rpx;
								border-bottom-left-radius: 20rpx;
								border-bottom-right-radius: 20rpx;
								transform: translateY(0);
								height: 190rpx;
								overflow: hidden;
								position: relative;

								.map {
									width: 480rpx;
									height: 190rpx;
								}

								.map-cover {
									position: absolute;
									width: 480rpx;
									height: 190rpx;
									top: 0;
									left: 0;
								}
							}
						}
					}
				}

				.msg-left {
					border: 1px solid #ccc;
					border-radius: 20rpx;
					float: left;
					background-color: #fff;
					position: relative;

					&:before {
						z-index: 0;
						display: block;
						content: '';
						position: absolute;
						left: 20rpx;
						bottom: -14rpx;
						width: 0;
						height: 0;
						border: 10rpx solid transparent;
						border-top-color: #fff;
						border-left-color: #fff;
						transform: skew(-25deg);
					}

					&:after {
						z-index: -1;
						display: block;
						content: '';
						position: absolute;
						left: 16rpx;
						bottom: -20rpx;
						width: 0;
						height: 0;
						border: 12rpx solid transparent;
						border-top-color: #ccc;
						border-left-color: #ccc;
						transform: skew(-25deg);
					}

					.voice {
						text-align: left;

						.voice-img {
							margin-right: 16rpx;
						}
					}
				}

				.msg-right {
					float: right;
					background-color: #0062B3;
					color: #fff;
					border-radius: 20rpx;
					position: relative;

					&:after {
						z-index: -1;
						display: block;
						content: '';
						position: absolute;
						right: 16rpx;
						bottom: -20rpx;
						width: 0;
						height: 0;
						border: 12rpx solid transparent;
						border-top-color: #0062B3;
						border-right-color: #0062B3;
						transform: skew(25deg);
					}

					.voice {
						text-align: right;

						.voice-img {
							transform: rotate(180deg);
							margin-left: 16rpx;
						}
					}

					.message .msg-map {
						background-color: #0062B3;

						.map-address {
							color: #ccc;
						}
					}
				}
			}
		}
	}
</style>