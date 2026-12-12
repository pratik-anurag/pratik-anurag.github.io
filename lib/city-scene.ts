// A composed city illustration, not a geographically aligned view.
export function drawCity(ctx: CanvasRenderingContext2D, w: number, h: number, light = false) {
  const palette = light ? {
    layers: ["#c2a2ad", "#a68a9b", "#766d87"],
    soudha: "#556879", shadow: "#3d5266", tower: "#536477",
    viaduct: "#354b5d", train: "#eee7ed", trainStripe: "#825b91",
    windowCool: "rgba(236,236,235,.4)", windowWarm: "rgba(255,220,166,.7)",
    columns: "#b2b8b7", crown: "#d5c2b1", trainWindows: "#58677d"
  } : {
    layers: ["#142333", "#0b1725", "#060f1b"],
    soudha: "#142536", shadow: "#0b1725", tower: "#122333",
    viaduct: "#08121f", train: "#343044", trainStripe: "#79648b",
    windowCool: "rgba(112,178,194,.25)", windowWarm: "rgba(239,187,112,.32)",
    columns: "rgba(218,185,130,.26)", crown: "rgba(216,192,142,.45)",
    trainWindows: "rgba(217,224,211,.45)"
  };
  // Draw every building in the same coordinate system so the background cannot
  // dwarf the landmarks on smaller canvases. Leave the upper half to the sky.
  ctx.save();
  const cityScale = Math.min(w / 760, h / 400);
  const cityWidth = w / cityScale;
  ctx.translate(0, h - 12 * cityScale);
  ctx.scale(cityScale, cityScale);
  for (let layer = 0; layer < 3; layer++) {
    const base = -18 + layer * 8;
    const bw = 48 + layer * 19;
    ctx.fillStyle = palette.layers[layer];
    for (let i=0; i < cityWidth/bw+1; i++) {
      const height = 35 + ((i * 73 + layer * 41) % 72);
      const x = i * bw, y = base-height;
      ctx.fillRect(x,y,bw-2,height+50);
      if (i%5===0) ctx.fillRect(x+bw*.48,y-8,1,8);
      for (let row=0; row<height/11-1; row++) for (let col=0; col<bw/9-1; col++) {
        if ((i*17+row*7+col*13+layer)%9>2) continue;
        ctx.fillStyle = (row+col)%4===0 ? palette.windowCool : palette.windowWarm;
        ctx.fillRect(x+5+col*9,y+9+row*11,2,3);
      }
      ctx.fillStyle = palette.layers[layer];
    }
  }
  
  // Vidhana Soudha: broad colonnade, stepped entrance and central dome.
  ctx.save();
  ctx.translate(cityWidth * .29, 0);
  ctx.scale(1, .72);
  ctx.fillStyle = palette.soudha;
  ctx.fillRect(-116, -132, 232, 125);
  ctx.fillRect(-126, -141, 252, 10);
  ctx.fillRect(-104, -153, 208, 12);
  ctx.fillRect(-30, -180, 60, 30);
  const dome = (x: number, y: number, radius: number) => {
    ctx.beginPath(); ctx.arc(x, y, radius, Math.PI, 0);
    ctx.lineTo(x + radius, y + 7); ctx.lineTo(x - radius, y + 7); ctx.closePath(); ctx.fill();
    ctx.fillRect(x - 1, y - radius - 12, 2, 12);
  };
  dome(0, -181, 25);
  dome(-91, -155, 12); dome(91, -155, 12);
  ctx.fillStyle = palette.columns;
  ctx.fillRect(-121, -133, 242, 2);
  for (let column = -101; column <= 101; column += 18) {
    ctx.fillRect(column, -120, 3, 66);
    ctx.fillRect(column - 2, -122, 7, 3);
  }
  ctx.fillStyle = palette.shadow;
  ctx.fillRect(-25, -83, 50, 70);
  for (let step=0; step<4; step++) ctx.fillRect(-42-step*7, -20+step*5, 84+step*14, 5);
  ctx.restore();
  
  // UB City-inspired tower: tall shaft and tiered, illuminated crown.
  ctx.save();
  ctx.translate(cityWidth * .76, 0);
  ctx.scale(.85, .78);
  ctx.fillStyle = palette.tower;
  ctx.fillRect(-30, -222, 60, 220);
  ctx.fillRect(-22, -243, 44, 22);
  ctx.fillRect(-15, -259, 30, 17);
  ctx.beginPath(); ctx.moveTo(-15,-259); ctx.lineTo(0,-285); ctx.lineTo(15,-259); ctx.fill();
  ctx.fillRect(-1,-301,2,20);
  ctx.strokeStyle = palette.crown; ctx.lineWidth = 1;
  for (const y of [-222,-243,-259]) { ctx.beginPath(); ctx.moveTo(-22,y); ctx.lineTo(22,y); ctx.stroke(); }
  for (let row=0; row<16; row++) for (let col=0; col<5; col++) {
    ctx.fillStyle = (row+col)%3 ? palette.windowCool : palette.windowWarm;
    ctx.fillRect(-22+col*10,-214+row*12,3,5);
  }
  ctx.restore();
  
  // Namma Metro viaduct, with a restrained purple train and lit carriage windows.
  ctx.fillStyle = palette.viaduct;
  ctx.fillRect(0,-28,cityWidth,9);
  for (let x=15; x<cityWidth; x+=125) {
    ctx.fillRect(x,-23,9,45); ctx.fillRect(x-8,-27,25,7);
  }
  const trainX = cityWidth * .46;
  ctx.fillStyle = palette.train;
  ctx.fillRect(trainX,-47,139,16);
  ctx.fillStyle = palette.trainStripe; ctx.fillRect(trainX,-34,139,3);
  ctx.fillStyle = palette.trainWindows;
  for (let i=0;i<12;i++) ctx.fillRect(trainX+6+i*11,-43,7,5);
  ctx.restore();
  if (light) {
    // Rain-tree canopies frame the city without covering the landmarks.
    for (const x of [-20, w + 20]) {
      const radius = 72 * cityScale;
      ctx.fillStyle = "#3b5963";
      ctx.fillRect(x - 3, h - radius * .7, 6, radius);
      ctx.beginPath();
      ctx.ellipse(x, h - radius * .75, radius, radius * .45, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
