// services/mock_api.js

/**
 * Mock Service to simulate Backend/AI behavior
 */

// 模拟的 AI 生成计划
const MOCK_PLAN_LEG_DAY = {
  id: "plan_gen_001",
  date: new Date().toISOString().split('T')[0],
  title: "下肢爆发力与基础力量",
  target_body_part: "Legs",
  summary: "鉴于你今天的状态反馈为'一般'，我们将重点放在高质量的爆发力动作，减少整体大重量容量。",
  exercises: [
    {
      id: "ex_001",
      name: "箱式跳 (Box Jump)",
      type: "Power",
      sets: 3,
      reps: "5",
      rpe_target: 6,
      rest_sec: 90,
      weight_guide: "自重",
      note: "专注于落地缓冲，膝盖不要内扣。"
    },
    {
      id: "ex_002",
      name: "颈后深蹲 (Back Squat)",
      type: "Strength",
      sets: 4,
      reps: "6",
      rpe_target: 8,
      rest_sec: 120,
      weight_guide: "80% 1RM",
      note: "控制下放速度 (3秒)，爆发性站起。"
    },
    {
      id: "ex_003",
      name: "罗马尼亚硬拉 (RDL)",
      type: "Hypertrophy",
      sets: 3,
      reps: "8-10",
      rpe_target: 7,
      rest_sec: 90,
      weight_guide: "60% 1RM",
      note: "感受大腿后侧拉伸，保持背部挺直。"
    }
  ]
};

// 模拟生成接口
export const generateWorkoutPlan = (context) => {
  return new Promise((resolve, reject) => {
    console.log("Mock API: Calling AI with context...", context);
    
    // 模拟网络延迟 1.5s
    setTimeout(() => {
      // 可以在这里根据 context.target 返回不同数据，目前先返回固定数据
      resolve({
        success: true,
        data: MOCK_PLAN_LEG_DAY
      });
    }, 1500);
  });
};

// 模拟保存日志接口
export const saveWorkoutLog = (logData) => {
  return new Promise((resolve) => {
    console.log("Mock API: Saving log...", logData);
    setTimeout(() => {
      resolve({
        success: true,
        message: "Workout saved successfully"
      });
    }, 800);
  });
};

