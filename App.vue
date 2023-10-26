<script>
	export default {
		onLaunch: function() {
			console.warn('当前组件仅支持 uni_modules 目录结构 ，请升级 HBuilderX 到 3.1.0 版本以上！')
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style lang="scss">
	/*每个页面公共css */
	@import '@/uni_modules/uni-scss/index.scss';
	/* #ifndef APP-NVUE */
	@import '@/static/customicons.css';
	// 设置整个项目的背景色
	
	.primary-btn{
		border-radius: 46rpx;
		color: #fff;
		background: linear-gradient(#00B19C, #0099B6);
		margin: 30px 0;
	}
	
	.primary-input{
		border: 1px solid #EAEAEA;
		height: 46px;
		border-radius: 46rpx;
		background-color: #fff;
		margin: 30px 0;
	}
	/* #endif */
	.example-info {
		font-size: 14px;
		color: #333;
		padding: 10px;
	}
</style>
