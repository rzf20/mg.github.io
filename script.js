// 沙粒飘落特效 + 仙女棒鼠标特效
(function() {
    // 沙粒飘落
    const canvas = document.getElementById('sandCanvas');
    if (canvas) {
        let ctx = canvas.getContext('2d'), w, h, parts = [];
        const colors = ['rgba(215,180,120,0.48)', 'rgba(200,160,100,0.42)', 'rgba(225,195,140,0.52)', 'rgba(185,145,90,0.4)'];
        function init() {
            parts = [];
            for (let i = 0; i < 150; i++) {
                parts.push({
                    x: Math.random() * w, y: Math.random() * h,
                    r: 1.5 + Math.random() * 2.5, sy: 0.5 + Math.random() * 1.5,
                    sx: -0.2 + Math.random() * 0.4, c: colors[Math.floor(Math.random() * colors.length)]
                });
            }
        }
        function resize() { w = innerWidth; h = innerHeight; canvas.width = w; canvas.height = h; init(); }
        function draw() {
            if (!ctx) return;
            ctx.clearRect(0, 0, w, h);
            for (let p of parts) {
                ctx.beginPath();
                ctx.ellipse(p.x, p.y, p.r, p.r * 0.85, 0, 0, Math.PI * 2);
                ctx.fillStyle = p.c;
                ctx.fill();
                p.x += p.sx;
                p.y += p.sy;
                if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; p.sy = 0.6 + Math.random() * 1.5; }
                if (p.x < -30) p.x = w + 20;
                if (p.x > w + 30) p.x = -20;
                p.sx += (Math.random() - 0.5) * 0.02;
            }
            requestAnimationFrame(draw);
        }
        window.addEventListener('resize', resize);
        resize();
        draw();
    }

    // 仙女棒特效
    const sparkContainer = document.getElementById('sparkleContainer');
    if (sparkContainer) {
        function addSpark(x, y) {
            let d = document.createElement('div');
            d.className = 'spark';
            let s = 4 + Math.random() * 5;
            d.style.width = s + 'px';
            d.style.height = s + 'px';
            d.style.left = x + 'px';
            d.style.top = y + 'px';
            d.style.position = 'absolute';
            d.style.background = 'radial-gradient(circle, #ffdd99, #ffb347)';
            d.style.borderRadius = '50%';
            d.style.pointerEvents = 'none';
            sparkContainer.appendChild(d);
            let life = 1;
            function anim() {
                life -= 0.03;
                if (life <= 0) { d.remove(); return; }
                d.style.opacity = life;
                requestAnimationFrame(anim);
            }
            anim();
            setTimeout(() => { if (d && d.parentNode) d.remove(); }, 500);
        }
        let lastT = 0;
        document.addEventListener('mousemove', (e) => {
            let now = Date.now();
            if (now - lastT > 20) {
                addSpark(e.clientX, e.clientY);
                lastT = now;
            }
        });
    }

    // 电话复制功能
    const phone = document.querySelector('.phone-number');
    if (phone) {
        phone.addEventListener('click', () => {
            navigator.clipboard.writeText('18826920928');
            alert('📞 号码已复制 188 2692 0928');
        });
    }
})();