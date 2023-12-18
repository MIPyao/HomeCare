 import {request} from '@/utils/request.js' //导入封装好的js文件
 
//登录  post请求
export const login = (data)=>{
  return request({
    url:'/loginByWeixin',
    method:'post',
    data:data
  })
}
 
//拿到当前用户信息  get请求 
export const getUserInfo = ()=>{
  return request({
    url:'/getUserInfo',
  })
}

 
//退出登录 
export const logout = ()=>{
  return request({
    url:'/logout',
  })
}

//拿到当前用户信息  get请求 
export const registByWechat = (data)=>{
  return request({
    url:'/registByWechat',
	method:'post',
	data: data
  })
}
