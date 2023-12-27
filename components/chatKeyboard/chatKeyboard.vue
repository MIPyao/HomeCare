<template>
	<view>
		<view class="submit">
			<view class="submit-chat">
				<view v-if="activeType == 'text'" class="btn-img" @tap="toggleRecords">
					<image class="btn-image" src="../../static/yuyin.png" />
				</view>
				<view v-if="activeType == 'record'" class="btn-img" @tap="toggleRecords">
					<image class="btn-image" src="../../static/jianpan.png" />
				</view>
				<textarea v-show="activeType == 'text'" v-model="msg" class="text btn" auto-height="true" :cursor-spacing="60" @input="handleTypeIn" @focus="focusInput"></textarea>
				<view v-show="activeType == 'record'" class="record btn" @touchstart="handleTouchStart" @touchend="handleTouchEnd" @touchmove="handleTouchMove">按住说话</view>
				<view class="btn-img" @tap="handleToggleTools">
					<image class="btn-image" src="../../static/tianjia.png" />
				</view>
			</view>
			<view class="tools" v-show="showTools">
				<view class="tools-group">
					<image class="tools-btn" src="../../static/zhaopian.png" @tap="album" />
					<view class="btn-title">照片</view>
				</view>
				<view class="tools-group">
					<image class="tools-btn" src="../../static/paishe.png" @tap="camera" />
					<view class="btn-title">拍摄</view>
				</view>
				<view class="tools-group">
					<image class="tools-btn" src="../../static/weizhi.png" @tap="chooseLocation"/>
					<view class="btn-title">位置</view>
				</view>
				<view class="tools-group" v-if="role === 'doctor'">
					<image class="tools-btn" src="../../static/yuyuezhenliao.png" @tap="goToPage('/pages/doctor/prescribe')" />
					<view class="btn-title">开具处方</view>
				</view>
				<view class="tools-group" v-if="role === 'nurse'">
					<image class="tools-btn" src="../../static/yuyuehuli.png" @tap="goToPage('/pages/nurse/appointmentCarework')" />
					<view class="btn-title">预约护理</view>
				</view>
				<view class="tools-group" v-if="role === 'nurse'">
					<image class="tools-btn" src="../../static/yuyuezhenliao.png" @tap="goToPage('/pages/consultation/chooseTime')" />
					<view class="btn-title">预约诊疗</view>
				</view>
				<view class="tools-group" v-if="role === 'nurse'">
					<image class="tools-btn" src="../../static/yuyuejiazheng.png" @tap="goToPage('/pages/nurse/appointmentHomemaking')"/>
					<view class="btn-title">预约家政</view>
				</view>
			</view>
		</view>
		<view class="voice-mask" v-if="showVoiceMask">
			<view class="voice-time-bar">
				<view class="duration" :style="{width: voiceDuration/0.6 + '%'}">
					{{voiceDuration}}″
				</view>
			</view>
			<view class="voice-cancel">
				上滑取消录音
			</view>
		</view>
	</view>
</template>

<script>
	const recorderManager = uni.getRecorderManager();
	
	export default {
		data() {
			return {
				activeType: 'text',
				msg: '',
				showTools: false,
				showVoiceMask: false,
				timer: null,
				voiceDuration: 1,
				cursorY: null,
			}
		},
		computed:{
			role() {
				return this.$store.state.userVO.role//nurse，doctor, patent功能不同
			},
		},
		methods: {
			goToPage(page) {
				uni.navigateTo({
					url: page
				})
			},
			//位置
			chooseLocation() {
				uni.chooseLocation({
					success:  (res) => {
						let location = {
							name: res.name,
							address: res.address,
							latitude: res.latitude,
							longitude: res.longitude
						}
						this.send(location, 3)
					}
				});
			},
			//开始录音
			handleTouchStart($event) {
				this.cursorY = $event.changedTouches[0].pageY;
				this.showVoiceMask = true;
				let sec = 1;
				this.timer = setInterval(() => {
					this.voiceDuration = sec + 1;
					sec++;
					if(sec === 60) {
						this.handleTouchEnd();
					}
				}, 1000);
				recorderManager.start();
			},
			//结束录音
			handleTouchEnd() {
				clearInterval(this.timer);
				recorderManager.stop();
				recorderManager.onStop((res) => {
					if(this.showVoiceMask) {
						this.send({
							voice: res.tempFilePath,
							time: this.voiceDuration
						}, 2);
					}
					this.voiceDuration = 1;
					this.showVoiceMask = false;
				});
			},
			//取消录音
			handleTouchMove($event) {
				if(this.cursorY - $event.changedTouches[0].pageY > 30) {
					clearInterval(this.timer);	
					this.showVoiceMask = false;
					recorderManager.stop();
				}
			},
			//照片
			album() {
				uni.chooseImage({
					sizeType: ['original', 'compressed'],
					sourceType: ['album'],
					success: (res) => {
						const filePaths = res.tempFilePaths;
						filePaths.forEach( file => {
							this.send(file, 1)
						})
					}
				})
			},
			//拍摄
			camera() {
				uni.chooseImage({
					sizeType: ['original', 'compressed'],
					sourceType: ['camera'],
					success: (res) => {
						const filePaths = res.tempFilePaths;
						filePaths.forEach( file => {
							this.send(file, 1)
						})
					}
				})
			},
			//切换音频
			toggleRecords() {
				if( this.activeType === 'record') {
					this.activeType = 'text'
				} else {
					this.activeType = 'record'
				}
				this.showTools = false;
				this.$nextTick(function() {
					this.getHeight();
				});
			},
			//输入框聚焦
			focusInput() {
				this.showTools = false;
				this.$nextTick(function() {
					this.getHeight();
				});
			},
			//获取高度
			getHeight() {
				const query = uni.createSelectorQuery().in(this);
				query.select('.submit').boundingClientRect(data => {
					this.$emit('getHeight',data.height)
				}).exec();
			},
			//文字发送
			handleTypeIn($event){
				let chatMsg = $event.detail.value;
				let pos = chatMsg.indexOf('\n');
				if(pos !== -1 && chatMsg.length > 1) {
					this.send(this.msg, 0)
				}
			},
			//工具
			handleToggleTools() {
				this.showTools = !this.showTools;
				this.$nextTick(function() {
					this.getHeight();
				});
			},
			//发送
			send(msg, type) {
				let msgObj = {
					message: msg,
					type: type
				}
				this.$emit('handleSend', msgObj)
				this.$nextTick(function() {
					this.msg = '';
				});
			}
		}
	}
</script>

<style lang="scss" scoped>
	.submit {
		background-color: rgba(0, 0, 0, .9);
		color: #fff;
		width: 100%;
		position: fixed;
		bottom: 0;
		z-index: 1002;
		padding-bottom: env(safe-area-inset-bottom);
	}
	.submit-chat {
		width: 100%;
		display: flex;
		align-items: flex-end;
		box-sizing: border-box;	
		padding: 14rpx;
		.btn-img .btn-image{
			width: 56rpx;
			height: 56rpx;
			margin: 0 10rpx;
			flex: auto;
		}
		.btn {
			flex: auto;
			background-color: #333;
			border-radius: 10rpx;
			max-height: 160rpx;
			margin: 0 10rpx;
			&.record {
				color: #999;
				text-align: center;
				padding: 20rpx;
			}
			&.text {
				padding: 10rpx 20rpx;
			}
		}
	}
	.tools {
		width: 100%;
		height: 430rpx;
		background-color: #111;
		.tools-group {
			display: inline-block;
			width: 25%;
			text-align: center;
			padding-top: 32rpx;
			box-sizing: border-box;
			.tools-btn {
				padding: 24rpx;
				text-align: center;
				background-color: #333;
				border-radius: 24rpx;
				width: 72rpx;
				height: 72rpx;
			}
			.btn-title {
				font-size: 24rpx;
				line-height: 34rpx;
			}
		}
	}
	.voice-mask {
		height: 100%;
		width: 100%;
		background-color: rgba(0, 0, 0, .3);
		position: fixed;
		top: 0;
		bottom: 0;
		z-index: 1001;
		.voice-time-bar {
			height: 84rpx;
			width: 600rpx;
			position: absolute;
			left: 0;
			right: 0;
			top: 0;
			bottom: 0;
			margin: auto;
			background-color: rgba(255, 255, 255, .2);
			border-radius: 42rpx;
			text-align: center;
			.duration {
				display: inline-block;
				text-align: center;
				font-size: 28rpx;
				color: #fff;
				background: linear-gradient(#00B19C, #0099B6);
				min-width: 120rpx;
				border-radius: 42rpx;
				line-height: 84rpx;
			}
		}
		.voice-cancel {
			position: absolute;
			bottom: 140rpx;
			margin-bottom: env(safe-area-inset-bottom);
			width: 100%;
			text-align: center;
			color: #fff;
			font-size: 32rpx;
		}
	}
</style>