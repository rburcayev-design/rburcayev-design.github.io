(() => {
  const tileSize = 60;
  const columns = 16;
  const rows = 10;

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
    context.fillStyle = "#8c5a43";
    context.fillRect(x + 19, y + 13, 5, 15);
    context.fillRect(x + 15, y + 17, 13, 4);
  }

  function drawBlock(context, spot, progress, index) {
    const colors = ["#9f6b51", "#b07c5f", "#8d685a", "#a57658", "#9d705e"];
    const centerX = spot.x * tileSize + tileSize / 2;
    const centerY = spot.y * tileSize + tileSize / 2 + 1;
    const scale = 0.58 + progress * 0.42;
    const width = 39 * scale;
    const height = 34 * scale;
    const x = centerX - width / 2;
    const y = centerY - height / 2;

    context.save();
    context.globalAlpha = progress;
    context.fillStyle = "#55554e";
    context.fillRect(x + 3, y + height - 2, width, 5);
    context.fillStyle = colors[index % colors.length];
    context.fillRect(x, y, width, height - 4);
    context.fillStyle = "#704c3e";
    context.fillRect(x - 2, y, width + 4, 6);

    const windowSize = 4;
    context.fillStyle = "#e5d7a4";
    for (let column = 0; column < 4; column += 1) {
      for (let row = 0; row < 2; row += 1) {
        context.fillRect(
          x + 5 + column * 8,
          y + 10 + row * 9,
          windowSize,
          windowSize,
        );
      }
    }
    context.fillStyle = "#463b34";
    context.fillRect(centerX - 3, y + height - 11, 6, 8);
    context.restore();
  }

  function drawPark(context, spot, progress) {
    const x = spot.x * tileSize + 7;
    const y = spot.y * tileSize + 7;
    const size = 46 * progress;
    const offset = (46 - size) / 2;
    context.save();
    context.globalAlpha = progress;
    context.fillStyle = "#a8b99a";
    context.fillRect(x + offset, y + offset, size, size);
    context.fillStyle = "#d9c99f";
    context.fillRect(x + 20, y + 5, 5, 36);
    context.fillRect(x + 6, y + 22, 34, 5);
    for (const [treeX, treeY] of [[11, 12], [33, 12], [11, 34], [34, 34]]) {
      context.fillStyle = "#527b52";
      context.fillRect(x + treeX - 5, y + treeY - 5, 12, 12);
      context.fillStyle = "#765a3c";
      context.fillRect(x + treeX - 1, y + treeY + 5, 4, 5);
    }
    context.restore();
  }

  function drawMetro(context, spot, progress) {
    const lineY = 8 * tileSize + tileSize / 2;
    const stationX = spot.x * tileSize + tileSize / 2;
    const stationY = spot.y * tileSize + tileSize / 2;
    context.save();
    context.globalAlpha = progress;
    context.strokeStyle = "#f5f1e7";
    context.lineWidth = 12;
    context.beginPath();
    context.moveTo(3 * tileSize, lineY);
    context.lineTo(stationX, lineY);
    context.lineTo(stationX, stationY);
    context.stroke();
    context.strokeStyle = "#bf5545";
    context.lineWidth = 6;
    context.beginPath();
    context.moveTo(3 * tileSize, lineY);
    context.lineTo(stationX, lineY);
    context.lineTo(stationX, stationY);
    context.stroke();
    context.fillStyle = "#fff8e9";
    context.fillRect(stationX - 11, stationY - 8, 22, 16);
    context.fillStyle = "#bf5545";
    context.fillRect(stationX - 7, stationY - 4, 14, 8);
    context.restore();
  }

  function drawLabel(context, spot) {
    const words = spot.title.split(" ");
    const lines = [];
    let line = "";
    context.font = "bold 9px Segoe UI, Arial, sans-serif";
    for (const word of words) {
      const next = line ? `${line} ${word}` : word;
      if (context.measureText(next).width > 58 && line) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    }
    if (line) lines.push(line);
    context.textAlign = "center";
    context.textBaseline = "top";
    context.fillStyle = "#303832";
    lines.slice(0, 2).forEach((text, index) => {
      context.fillText(
        text,
        spot.x * tileSize + tileSize / 2,
        spot.y * tileSize + 48 + index * 10,
        58,
      );
    });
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

  function draw(context, player, spots, builtProgress) {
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
      } else if (spot.build === "park") {
        drawPark(context, spot, progress);
      } else if (spot.build === "metro") {
        drawMetro(context, spot, progress);
      } else {
        drawBlock(context, spot, progress, index);
      }
      drawLabel(context, spot);
    });

    drawPlayer(context, player);
  }

  window.cityGameMap = {
    width: columns * tileSize,
    height: rows * tileSize,
    columns,
    rows,
    draw,
  };
})();
