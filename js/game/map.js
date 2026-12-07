(() => {
  const tileSize = 60;
  const columns = 16;
  const rows = 13;
  const secretDoor = { x: 13, y: 11 };

  function drawRoads(context) {
    context.fillStyle = "#b9b7ac";
    for (const row of [4, 8]) {
      context.fillRect(0, row * tileSize, columns * tileSize, tileSize);
      context.fillStyle = "#777b75";
      context.fillRect(0, row * tileSize + 7, columns * tileSize, tileSize - 14);
      context.fillStyle = "#eee7c9";
      for (let x = 10; x < columns * tileSize; x += 54) {
        context.fillRect(x, row * tileSize + tileSize / 2 - 2, 26, 4);
      }
      context.fillStyle = "#b9b7ac";
    }

    for (const column of [4, 10]) {
      context.fillStyle = "#b9b7ac";
      context.fillRect(column * tileSize, 0, tileSize, rows * tileSize);
      context.fillStyle = "#777b75";
      context.fillRect(column * tileSize + 7, 0, tileSize - 14, rows * tileSize);
      context.fillStyle = "#eee7c9";
      for (let y = 10; y < rows * tileSize; y += 54) {
        context.fillRect(column * tileSize + tileSize / 2 - 2, y, 4, 26);
      }
    }
  }

  function drawEmptyLot(context, spot) {
    const x = spot.x * tileSize + 9;
    const y = spot.y * tileSize + 7;
    context.fillStyle = "#c8c2ad";
    context.fillRect(x, y, 42, 42);
    context.fillStyle = "#e4decb";
    context.fillRect(x + 3, y + 3, 36, 36);
    context.strokeStyle = "#929082";
    context.setLineDash([3, 3]);
    context.strokeRect(x + 6.5, y + 6.5, 29, 29);
    context.setLineDash([]);
  }

  function drawSmallBuilding(context, x, y, scale, color, progress) {
    const width = 24 * scale;
    const height = 30 * scale;
    context.save();
    context.globalAlpha = progress;
    context.fillStyle = "#4d5049";
    context.fillRect(x - width / 2 + 2 * scale, y + height / 2 - 2 * scale, width, 4 * scale);
    context.fillStyle = color;
    context.fillRect(x - width / 2, y - height / 2, width, height - 4 * scale);
    context.fillStyle = "#654a3b";
    context.fillRect(x - width / 2 - scale, y - height / 2, width + 2 * scale, 5 * scale);
    context.fillStyle = "#f3dfa5";
    context.fillRect(x - 7 * scale, y - 7 * scale, 4 * scale, 5 * scale);
    context.fillRect(x + 3 * scale, y - 7 * scale, 4 * scale, 5 * scale);
    context.fillRect(x - 7 * scale, y + 1 * scale, 4 * scale, 5 * scale);
    context.fillRect(x + 3 * scale, y + 1 * scale, 4 * scale, 5 * scale);
    context.restore();
  }

  function drawExtraBuildings(context, spot, progress, index, scale) {
    const centerX = spot.x * tileSize + tileSize / 2;
    const centerY = spot.y * tileSize + tileSize / 2;
    const colors = ["#9f6b51", "#b07c5f", "#8d685a", "#a57658", "#9d705e"];
    drawSmallBuilding(
      context,
      centerX - 44 * scale,
      centerY,
      scale,
      colors[index % colors.length],
      progress,
    );
    drawSmallBuilding(
      context,
      centerX + 44 * scale,
      centerY,
      scale,
      colors[(index + 2) % colors.length],
      progress,
    );
  }

  function drawBlock(context, spot, progress, index, scale) {
    const colors = ["#9f6b51", "#b07c5f", "#8d685a", "#a57658", "#9d705e"];
    const centerX = spot.x * tileSize + tileSize / 2;
    const centerY = spot.y * tileSize + tileSize / 2 + 1;
    const width = 43 * scale;
    const height = 39 * scale;
    const x = centerX - width / 2;
    const y = centerY - height / 2;

    context.save();
    context.globalAlpha = progress;
    context.fillStyle = "#55554e";
    context.fillRect(x + 3 * scale, y + height - 2 * scale, width, 5 * scale);
    context.fillStyle = colors[index % colors.length];
    context.fillRect(x, y, width, height - 4 * scale);
    context.fillStyle = "#704c3e";
    context.fillRect(x - 2 * scale, y, width + 4 * scale, 6 * scale);

    context.fillStyle = "#e5d7a4";
    for (let column = 0; column < 4; column += 1) {
      for (let row = 0; row < 2; row += 1) {
        context.fillRect(
          x + (5 + column * 8) * scale,
          y + (10 + row * 9) * scale,
          4 * scale,
          4 * scale,
        );
      }
    }
    context.fillStyle = "#463b34";
    context.fillRect(centerX - 3 * scale, y + height - 11 * scale, 6 * scale, 8 * scale);
    context.restore();
  }

  function drawPark(context, spot, progress, scale) {
    const centerX = spot.x * tileSize + tileSize / 2;
    const centerY = spot.y * tileSize + tileSize / 2;
    const size = 72 * scale * progress;
    context.save();
    context.globalAlpha = progress;
    context.fillStyle = "#a8b99a";
    context.fillRect(centerX - size / 2, centerY - size / 2, size, size);
    context.fillStyle = "#d9c99f";
    context.fillRect(centerX - 2 * scale, centerY - 28 * scale, 4 * scale, 56 * scale);
    context.fillRect(centerX - 28 * scale, centerY - 2 * scale, 56 * scale, 4 * scale);
    for (const [treeX, treeY] of [[-22, -21], [22, -21], [-22, 21], [22, 21]]) {
      context.fillStyle = "#527b52";
      context.fillRect(
        centerX + (treeX - 6) * scale,
        centerY + (treeY - 6) * scale,
        12 * scale,
        12 * scale,
      );
      context.fillStyle = "#765a3c";
      context.fillRect(centerX + (treeX - 2) * scale, centerY + treeY * scale, 4 * scale, 7 * scale);
    }
    context.restore();
  }

  function drawMetro(context, spot, progress, scale) {
    const lineY = 8 * tileSize + tileSize / 2;
    const stationX = spot.x * tileSize + tileSize / 2;
    const stationY = spot.y * tileSize + tileSize / 2;
    context.save();
    context.globalAlpha = progress;
    context.strokeStyle = "#f5f1e7";
    context.lineWidth = 12 * scale;
    context.beginPath();
    context.moveTo(3 * tileSize, lineY);
    context.lineTo(stationX, lineY);
    context.lineTo(stationX, stationY);
    context.stroke();
    context.strokeStyle = "#bf5545";
    context.lineWidth = 6 * scale;
    context.beginPath();
    context.moveTo(3 * tileSize, lineY);
    context.lineTo(stationX, lineY);
    context.lineTo(stationX, stationY);
    context.stroke();
    context.fillStyle = "#fff8e9";
    context.fillRect(stationX - 13 * scale, stationY - 9 * scale, 26 * scale, 18 * scale);
    context.fillStyle = "#bf5545";
    context.fillRect(stationX - 8 * scale, stationY - 5 * scale, 16 * scale, 10 * scale);
    context.restore();
  }

  function drawIcon(context, icon, centerX, centerY, size) {
    context.save();
    context.translate(centerX - size / 2, centerY - size / 2);
    context.scale(size / 32, size / 32);
    context.lineJoin = "miter";
    context.lineCap = "square";

    if (icon === "graduation-cap") {
      context.fillStyle = "#243b4d";
      context.beginPath();
      context.moveTo(2, 11);
      context.lineTo(16, 4);
      context.lineTo(30, 11);
      context.lineTo(16, 18);
      context.closePath();
      context.fill();
      context.fillRect(7, 16, 18, 5);
      context.fillRect(8, 20, 16, 3);
      context.strokeStyle = "#bf5545";
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(26, 12);
      context.lineTo(26, 22);
      context.stroke();
      context.fillRect(24, 21, 4, 4);
    } else if (icon === "briefcase") {
      context.fillStyle = "#354f5a";
      context.fillRect(3, 10, 26, 18);
      context.fillStyle = "#bf704c";
      context.fillRect(6, 13, 20, 12);
      context.strokeStyle = "#354f5a";
      context.lineWidth = 3;
      context.strokeRect(10, 5, 12, 8);
      context.fillStyle = "#f0d998";
      context.fillRect(14, 16, 4, 5);
      context.fillRect(3, 14, 4, 3);
      context.fillRect(25, 14, 4, 3);
    } else if (icon === "school") {
      context.fillStyle = "#354f5a";
      context.beginPath();
      context.moveTo(2, 12);
      context.lineTo(16, 3);
      context.lineTo(30, 12);
      context.closePath();
      context.fill();
      context.fillStyle = "#d7a46d";
      context.fillRect(5, 13, 22, 14);
      context.fillStyle = "#354f5a";
      context.fillRect(3, 27, 26, 3);
      context.fillRect(9, 15, 3, 10);
      context.fillRect(15, 15, 3, 10);
      context.fillRect(21, 15, 3, 10);
    } else if (icon === "chip") {
      context.fillStyle = "#344d56";
      for (const pin of [6, 13, 20, 27]) {
        context.fillRect(pin, 1, 2, 5);
        context.fillRect(pin, 26, 5, 2);
        context.fillRect(1, pin, 5, 2);
        context.fillRect(26, pin, 5, 2);
      }
      context.fillStyle = "#bd7452";
      context.fillRect(7, 7, 18, 18);
      context.fillStyle = "#f6e8be";
      context.fillRect(11, 11, 10, 10);
      context.fillStyle = "#344d56";
      context.font = "bold 7px monospace";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillText("AI", 16, 16);
    } else if (icon === "tree") {
      context.fillStyle = "#75533a";
      context.fillRect(13, 19, 7, 11);
      context.fillStyle = "#426e4b";
      context.fillRect(9, 4, 15, 7);
      context.fillRect(5, 10, 22, 9);
      context.fillRect(9, 17, 15, 6);
      context.fillStyle = "#72905d";
      context.fillRect(11, 7, 10, 4);
      context.fillRect(8, 12, 7, 4);
    } else if (icon === "plane") {
      context.fillStyle = "#354f5a";
      context.beginPath();
      context.moveTo(16, 2);
      context.lineTo(20, 13);
      context.lineTo(30, 20);
      context.lineTo(29, 23);
      context.lineTo(19, 20);
      context.lineTo(18, 28);
      context.lineTo(22, 31);
      context.lineTo(21, 32);
      context.lineTo(16, 30);
      context.lineTo(11, 32);
      context.lineTo(10, 31);
      context.lineTo(14, 28);
      context.lineTo(13, 20);
      context.lineTo(3, 23);
      context.lineTo(2, 20);
      context.lineTo(12, 13);
      context.closePath();
      context.fill();
      context.fillStyle = "#bf5545";
      context.fillRect(14, 10, 4, 8);
    } else if (icon === "wrench") {
      context.strokeStyle = "#354f5a";
      context.lineWidth = 6;
      context.beginPath();
      context.moveTo(9, 25);
      context.lineTo(21, 13);
      context.stroke();
      context.strokeStyle = "#bf704c";
      context.lineWidth = 4;
      context.beginPath();
      context.arc(7, 27, 4, 0, Math.PI * 2);
      context.stroke();
      context.fillStyle = "#354f5a";
      context.beginPath();
      context.moveTo(18, 11);
      context.lineTo(24, 4);
      context.lineTo(30, 5);
      context.lineTo(25, 12);
      context.lineTo(28, 16);
      context.lineTo(21, 18);
      context.closePath();
      context.fill();
    }

    context.restore();
  }

  function drawSpotBadge(context, spot, centerX, centerY, progress, scale) {
    const badgeSize = 62 * scale;
    const badgeX = centerX - badgeSize / 2;
    const badgeY = centerY - badgeSize / 2;
    const built = progress > 0;

    context.save();
    if (!built) {
      context.shadowColor = "#e59424";
      context.shadowBlur = 12 * scale;
      context.shadowOffsetX = 0;
      context.shadowOffsetY = 0;
    }
    context.fillStyle = built ? "#dcebd8" : "#fff2c7";
    context.fillRect(badgeX, badgeY, badgeSize, badgeSize);
    context.shadowBlur = 0;
    context.strokeStyle = built ? "#315d3b" : "#9c542f";
    context.lineWidth = 3 * scale;
    context.strokeRect(badgeX + 1.5 * scale, badgeY + 1.5 * scale, badgeSize - 3 * scale, badgeSize - 3 * scale);
    drawIcon(context, spot.icon, centerX, centerY, 36 * scale);

    if (built) {
      context.fillStyle = "#315d3b";
      context.fillRect(badgeX + badgeSize - 13 * scale, badgeY + 3 * scale, 10 * scale, 10 * scale);
      context.strokeStyle = "#fff";
      context.lineWidth = 2 * scale;
      context.beginPath();
      context.moveTo(badgeX + badgeSize - 11 * scale, badgeY + 8 * scale);
      context.lineTo(badgeX + badgeSize - 8 * scale, badgeY + 11 * scale);
      context.lineTo(badgeX + badgeSize - 4 * scale, badgeY + 5 * scale);
      context.stroke();
    } else {
      context.fillStyle = "#9c542f";
      context.beginPath();
      context.moveTo(centerX, badgeY - 8 * scale);
      context.lineTo(centerX - 5 * scale, badgeY - 1 * scale);
      context.lineTo(centerX + 5 * scale, badgeY - 1 * scale);
      context.closePath();
      context.fill();
    }
    context.restore();
  }

  function wrapLabel(context, title, maxWidth) {
    const lines = [];
    let line = "";
    for (const word of title.split(" ")) {
      const next = line ? `${line} ${word}` : word;
      if (line && context.measureText(next).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    }
    if (line) lines.push(line);
    return lines;
  }

  function drawLabel(context, spot, centerX, centerY, scale, labelAbove) {
    const fontSize = 14 * scale;
    const labelWidth = 84 * scale;
    const padding = 4 * scale;
    const lineHeight = 16 * scale;
    context.save();
    context.font = `700 ${fontSize}px Segoe UI, Arial, sans-serif`;
    const lines = wrapLabel(context, spot.title, labelWidth - padding * 2);
    const labelHeight = lines.length * lineHeight + padding * 2;
    const badgeSize = 62 * scale;
    const horizontalPadding = 4 * scale;
    const labelCenterX = Math.max(
      labelWidth / 2 + horizontalPadding,
      Math.min(columns * tileSize - labelWidth / 2 - horizontalPadding, centerX),
    );
    const labelX = labelCenterX - labelWidth / 2;
    const labelY = labelAbove
      ? centerY - badgeSize / 2 - labelHeight - 4 * scale
      : centerY + badgeSize / 2 + 4 * scale;

    context.fillStyle = "#fffefa";
    context.fillRect(labelX, labelY, labelWidth, labelHeight);
    context.strokeStyle = "#26342e";
    context.lineWidth = 1.5 * scale;
    context.strokeRect(labelX + 0.75 * scale, labelY + 0.75 * scale, labelWidth - 1.5 * scale, labelHeight - 1.5 * scale);
    context.fillStyle = "#202522";
    context.textAlign = "center";
    context.textBaseline = "middle";
    lines.forEach((line, index) => {
      context.fillText(
        line,
        labelCenterX,
        labelY + padding + lineHeight * (index + 0.5),
        labelWidth - padding * 2,
      );
    });
    context.restore();
  }

  function drawPlayer(context, player) {
    const centerX = player.x * tileSize + tileSize / 2;
    const centerY = player.y * tileSize + tileSize / 2;
    context.fillStyle = "#f7f2e7";
    context.fillRect(centerX - 11, centerY - 14, 22, 25);
    context.fillStyle = "#26342e";
    context.fillRect(centerX - 8, centerY - 11, 16, 20);
    context.fillStyle = "#c66b4b";
    context.fillRect(centerX - 8, centerY - 11, 16, 7);
    context.fillStyle = "#f2c99e";
    context.fillRect(centerX - 4, centerY - 17, 8, 7);
    context.fillStyle = "#eee4c6";
    context.fillRect(centerX - 4, centerY - 2, 3, 3);
    context.fillRect(centerX + 2, centerY - 2, 3, 3);
  }

  function drawSecretDoor(context, scale, unlocked) {
    const centerX = secretDoor.x * tileSize + tileSize / 2;
    const centerY = secretDoor.y * tileSize + tileSize / 2;
    const panelWidth = 92 * scale;
    const panelHeight = 78 * scale;
    const panelX = centerX - panelWidth / 2;
    const panelY = centerY - panelHeight / 2;
    const doorColor = unlocked ? "#a66c4e" : "#8a8980";
    const outlineColor = unlocked ? "#4c382d" : "#686a64";
    context.save();
    context.fillStyle = unlocked ? "#fffefa" : "#e5e3db";
    context.fillRect(panelX, panelY, panelWidth, panelHeight);
    context.strokeStyle = unlocked ? "#26342e" : "#777970";
    context.lineWidth = 2 * scale;
    context.strokeRect(panelX + scale, panelY + scale, panelWidth - 2 * scale, panelHeight - 2 * scale);
    context.globalAlpha = unlocked ? 1 : 0.58;
    context.shadowColor = unlocked ? "#e59424" : "transparent";
    context.shadowBlur = unlocked ? 12 * scale : 0;
    context.fillStyle = outlineColor;
    context.fillRect(centerX - 15 * scale, centerY - 27 * scale, 30 * scale, 37 * scale);
    context.fillStyle = doorColor;
    context.fillRect(centerX - 11 * scale, centerY - 23 * scale, 22 * scale, 32 * scale);
    context.shadowBlur = 0;
    context.fillStyle = unlocked ? "#e6d3ad" : "#c5c2b8";
    context.fillRect(centerX - 8 * scale, centerY - 18 * scale, 4 * scale, 5 * scale);
    context.fillRect(centerX + 4 * scale, centerY - 18 * scale, 4 * scale, 5 * scale);
    if (unlocked) {
      context.fillStyle = "#f2d28d";
      context.fillRect(centerX + 5 * scale, centerY - 6 * scale, 3 * scale, 3 * scale);
    } else {
      context.strokeStyle = "#3e4540";
      context.lineWidth = 3 * scale;
      context.beginPath();
      context.arc(centerX, centerY - 8 * scale, 6 * scale, Math.PI, 0);
      context.stroke();
      context.fillStyle = "#3e4540";
      context.fillRect(centerX - 8 * scale, centerY - 8 * scale, 16 * scale, 12 * scale);
      context.fillStyle = "#eee2bc";
      context.fillRect(centerX - scale, centerY - 4 * scale, 2 * scale, 5 * scale);
    }
    context.globalAlpha = 1;
    const labelLines = unlocked ? ["Behind the", "scenes"] : ["Locked"];
    const labelY = centerY + 13 * scale;
    context.fillStyle = unlocked ? "#202522" : "#4f544e";
    context.font = `700 ${14 * scale}px Segoe UI, Arial, sans-serif`;
    context.textAlign = "center";
    context.textBaseline = "middle";
    labelLines.forEach((line, index) => {
      context.fillText(line, centerX, labelY + index * 15 * scale);
    });
    context.restore();
  }

  function draw(context, player, spots, builtProgress, scale = 1, secretUnlocked = false) {
    context.clearRect(0, 0, columns * tileSize, rows * tileSize);
    context.fillStyle = "#d6d3c7";
    context.fillRect(0, 0, columns * tileSize, rows * tileSize);

    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        context.fillStyle = (row + column) % 2 === 0 ? "#d9d6ca" : "#d4d1c5";
        context.fillRect(
          column * tileSize + 2,
          row * tileSize + 2,
          tileSize - 4,
          tileSize - 4,
        );
        context.strokeStyle = "#c3c0b5";
        context.lineWidth = 1;
        context.strokeRect(
          column * tileSize + 4.5,
          row * tileSize + 4.5,
          tileSize - 9,
          tileSize - 9,
        );
      }
    }

    drawRoads(context);

    spots.forEach((spot, index) => {
      const progress = builtProgress.get(spot.id) || 0;
      if (progress === 0) {
        drawEmptyLot(context, spot);
      } else {
        drawExtraBuildings(context, spot, progress, index, scale);
        if (spot.build === "park") {
          drawPark(context, spot, progress, scale);
        } else if (spot.build === "metro") {
          drawMetro(context, spot, progress, scale);
        } else {
          drawBlock(context, spot, progress, index, scale);
        }
      }
    });

    spots.forEach((spot) => {
      const progress = builtProgress.get(spot.id) || 0;
      const centerX = spot.x * tileSize + tileSize / 2;
      const centerY = spot.y * tileSize + tileSize / 2;
      drawSpotBadge(context, spot, centerX, centerY, progress, scale);
      drawLabel(context, spot, centerX, centerY, scale, spot.y >= rows - 3);
    });

    drawSecretDoor(context, scale, secretUnlocked);

    drawPlayer(context, player);
  }

  window.cityGameMap = {
    width: columns * tileSize,
    height: rows * tileSize,
    columns,
    rows,
    secretDoor,
    draw,
  };
})();
