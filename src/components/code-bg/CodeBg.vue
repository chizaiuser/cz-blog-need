<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue';

// 获取canvas元素
const canvasRef = ref<HTMLCanvasElement | null>(null);
let ctx: CanvasRenderingContext2D | null = null;
let animationId: number | null = null;

// 字符集 - 使用日文和数字模拟代码雨效果
const chars = "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789";
const charArray = chars.split("");

// 字符大小
const fontSize = 14;

// 创建一个数组来存储每列的当前y坐标
let drops: number[] = [];

// 初始化drops数组
const initDrops = () => {
  if (!canvasRef.value) return;
  
  const columns = canvasRef.value.width / fontSize;
  drops = [];
  for (let i = 0; i < columns; i++) {
    drops[i] = Math.random() * -100;
  }
};

// 设置canvas尺寸为窗口尺寸
const resizeCanvas = () => {
  if (!canvasRef.value) return;
  
  canvasRef.value.width = window.innerWidth;
  canvasRef.value.height = window.innerHeight;
  initDrops();
};

// 绘制函数
const draw = () => {
  if (!canvasRef.value || !ctx) return;
  
  // 设置半透明黑色背景来创建淡出效果
  ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
  ctx.fillRect(0, 0, canvasRef.value.width, canvasRef.value.height);
  
  // 设置文字样式
  ctx.font = `${fontSize}px monospace`;
  ctx.fillStyle = "#0F0"; // 绿色文字
  
  
  // 遍历每列
  for (let i = 0; i < drops.length; i++) {
    // 随机选择一个字符
    const text = charArray[Math.floor(Math.random() * charArray.length)];
    
    // 绘制字符
    ctx.fillText(text, i * fontSize, drops[i] * fontSize);
    
    // 如果到达底部或者随机因素，重置到顶部
    if (drops[i] * fontSize > canvasRef.value.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
    
    // 增加y坐标
    drops[i]++;
  }
  
  animationId = requestAnimationFrame(draw);
};

onMounted(() => {
  if (canvasRef.value) {
    ctx = canvasRef.value.getContext('2d');
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    animationId = requestAnimationFrame(draw);
  }
});

onUnmounted(() => {
  window.removeEventListener('resize', resizeCanvas);
  if (animationId) {
    cancelAnimationFrame(animationId);
  }
});
</script>

<template>
    <div class="code-bg">
         <canvas id="canvas" ref="canvasRef"></canvas>
    </div>
</template>

<style scoped>
.code-bg{
    width: 100vw;
    height: 100vh;
    position: absolute;
    top: 0;
    left: 0;
    background-color: #000;
    overflow: hidden;
}
.code-bg>canvas{
    width: 100%;
    height: 100%;
    display: block;
}

</style>
