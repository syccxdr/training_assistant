// pages/logger/index.js
import { saveWorkoutLog } from '../../services/mock_api';

const app = getApp();

Page({
  data: {
    plan: null,
    logs: [], // 这是一个本地状态，用于存储用户输入
    isSaving: false
  },

  onShow() {
    this.initLogger();
  },

  initLogger() {
    const plan = app.globalData.currentPlan;
    if (!plan) {
      this.setData({ plan: null, logs: [] });
      return;
    }

    // 如果 logs 已经初始化过且 ID 匹配，就不重置（防止用户切出去再切回来数据丢失）
    if (this.data.logs.length > 0 && this.data.plan?.id === plan.id) {
      return;
    }

    // 初始化 Log 结构
    // 我们把 Plan 里的 exercises 映射为 logs 结构，预生成 sets 数组
    const logs = plan.exercises.map(ex => ({
      id: ex.id,
      name: ex.name,
      sets: Array.from({ length: ex.sets }).map(() => ({
        weight: '', // 用户输入
        reps: '',   // 用户输入
        rpe: '',
        target_weight: ex.weight_guide, // 作为 placeholder
        target_reps: ex.reps
      }))
    }));

    this.setData({
      plan: plan,
      logs: logs
    });
  },

  onInputChange(e) {
    const { exIdx, setIdx, field } = e.currentTarget.dataset;
    const value = e.detail.value;

    // 更新本地数据
    const key = `logs[${exIdx}].sets[${setIdx}].${field}`;
    this.setData({
      [key]: value
    });
  },

  goHome() {
    wx.switchTab({
      url: '/pages/index/index',
    });
  },

  async finishWorkout() {
    if (this.data.isSaving) return;

    // 简单验证：至少输入了一个数据
    // 实际项目中可以做更复杂的验证
    
    this.setData({ isSaving: true });

    try {
      const logData = {
        plan_id: this.data.plan.id,
        date: new Date(),
        details: this.data.logs
      };

      const res = await saveWorkoutLog(logData);

      if (res.success) {
        wx.showToast({
          title: '训练已完成!',
          icon: 'success'
        });

        // 清空全局计划，表示完成
        app.globalData.currentPlan = null;
        
        // 跳转回首页或历史页
        setTimeout(() => {
          wx.switchTab({
            url: '/pages/index/index',
          });
        }, 1500);
      }
    } catch (err) {
      wx.showToast({
        title: '保存失败',
        icon: 'none'
      });
    } finally {
      this.setData({ isSaving: false });
    }
  }
});

