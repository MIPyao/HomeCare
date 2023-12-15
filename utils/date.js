export function judgeDate(date) {
	//获取到今天的时间
	let nowTime = new Date();
	//把时分秒的时间设置为0点
	nowTime.setHours(0);
	nowTime.setMinutes(0);
	nowTime.setSeconds(0);
	nowTime.setMilliseconds(0);
	let today = nowTime.getTime();
	//获取到传递过来的时间转化为字符串
	//先预留后端传递的日期格式获取时分秒
	let rawTime = date;
	let rawTimeAll = new Date(date);
	let rawHours = rawTimeAll.getHours() > 9 ? rawTimeAll.getHours() : '0' + rawTimeAll.getHours();
	let rawMinutes = rawTimeAll.getMinutes() > 9 ? rawTimeAll.getMinutes() : '0' + rawTimeAll.getMinutes();
	let rawSeconds = rawTimeAll.getSeconds() > 9 ? rawTimeAll.getSeconds() : '0' + rawTimeAll.getSeconds();
	let rawYear = rawTimeAll.getFullYear();
	let rawMonth = rawTimeAll.getMonth()+1;
	let rawDate = rawTimeAll.getDate();
	date = date.substring(0, 19);
	date = date.replace(/-/g, '/');
	var timestamp = new Date(date).getTime();
	let otime = today - timestamp;
	let isToday = otime / 1000 / 60 / 60
	if (isToday >= -24 && isToday <= 0) {
		return `今天 ${rawHours}:${rawMinutes}`
	} else if (isToday > 0 && isToday <= 24) {
		return `昨天 ${rawHours}:${rawMinutes}`
	} else if (isToday > -48 && isToday < -24) {
		return `明天 ${rawHours}:${rawMinutes}`
	} else {
		return `${rawYear}年${rawMonth}月${rawDate}日 ${rawHours}:${rawMinutes}`
	}
}

export function judgeTime() {
	let now = new Date();
	let hour = now.getHours();
	if (hour < 6) {
		return ("凌晨")
	} else if (hour < 9) {
		return ("早上")	
	} else if (hour < 12) {
		return ("上午")
	} else if (hour < 14) {
		return ("中午")
	} else if (hour < 17) {
		return ("下午")
	} else if (hour < 19) {
		return ("傍晚")
	} else if (hour < 22) {
		return ("晚上")
	} else {
		return ("夜里")
	}
}