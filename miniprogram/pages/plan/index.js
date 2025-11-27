// pages/plan/index.js
const app = getApp();

Page({
  data: {
    plan: null
  },

  onShow() {
    // 每次显示页面时，从全局数据获取最新计划
    // 这样当在首页生成新计划后，切过来能自动更新
    if (app.globalData.currentPlan) {
      this.setData({
        plan: app.globalData.currentPlan
      });
    }
  },

  startWorkout() {
    if (!this.data.plan) return;
    
    // 跳转到记录页面
    // 实际场景中，可能需要把 plan_id 传过去，或者 logger 直接读取 globalData
    wx.switchTab({
      url: '/pages/logger/index',
    });
  }
});

