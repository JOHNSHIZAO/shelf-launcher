// 從主畫面圖示啟動時直接轉到 App；一般瀏覽時留在本頁，方便「加到主畫面」
if (new URLSearchParams(location.search).get('go') === '1' || matchMedia('(display-mode: standalone)').matches) {
  location.replace('https://claude.ai/artifact/SNYcRPcsnjuWu7gvCiq1Uv');
}
