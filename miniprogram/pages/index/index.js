// pages/index/index.js
import { generateWorkoutPlan } from '../../services/mock_api';

const app = getApp();

Page({
  data: {
    targets: ['下肢 (力量/爆发)', '上肢 (推/胸肩)', '上肢 (拉/背)', '全身功能性', '核心与恢复'],
    targetIndex: 0,
    statusText: '',
    isLoading: false
  },

  bindTargetChange(e) {
    this.setData({
      targetIndex: e.detail.value
    });
  },

  bindStatusInput(e) {
    this.setData({
      statusText: e.detail.value
    });
  },

  async onGeneratePlan() {
    if (this.data.isLoading) return;

    this.setData({ isLoading: true });

    const context = {
      target: this.data.targets[this.data.targetIndex],
      status: this.data.statusText
    };

    try {
      // Call Mock API
      const res = await generateWorkoutPlan(context);
      
      if (res.success) {
        // Store plan in global data so Plan Page can read it
        app.globalData.currentPlan = res.data;
        
        wx.showToast({
          title: '计划已生成',
          icon: 'success'
        });

        // Switch to Plan Tab
        setTimeout(() => {
          wx.switchTab({
            url: '/pages/plan/index',
          });
        }, 500);
      }
    } catch (err) {
      console.error(err);
      wx.showToast({
        title: '生成失败',
        icon: 'none'
      });
    } finally {
      this.setData({ isLoading: false });
    }
  }
});

