const BulletHoles = () => {
  // Fixed positions for bullet holes scattered across the screen
  const holes = [
    { top: '8%', left: '12%', size: 10 },
    { top: '15%', right: '8%', size: 8 },
    { top: '35%', left: '5%', size: 12 },
    { top: '52%', right: '10%', size: 9 },
    { top: '68%', left: '88%', size: 11 },
    { top: '78%', left: '7%', size: 7 },
    { top: '42%', right: '4%', size: 6 },
    { top: '88%', right: '15%', size: 10 },
    { top: '22%', left: '92%', size: 8 },
    { top: '60%', left: '3%', size: 9 },
  ];

  const splatters = [
    { top: '7%', left: '10%', width: 35, height: 25, rotate: 20 },
    { top: '34%', left: '3%', width: 40, height: 20, rotate: -15 },
    { top: '51%', right: '8%', width: 30, height: 35, rotate: 45 },
    { top: '77%', left: '5%', width: 25, height: 30, rotate: -30 },
    { top: '87%', right: '13%', width: 35, height: 22, rotate: 10 },
  ];

  return (
    <>
      {holes.map((hole, i) => (
        <div
          key={`hole-${i}`}
          className="bullet-hole"
          style={{
            top: hole.top,
            left: hole.left,
            right: (hole as any).right,
            width: hole.size,
            height: hole.size,
          }}
        />
      ))}
      {splatters.map((s, i) => (
        <div
          key={`splat-${i}`}
          className="blood-splatter"
          style={{
            top: s.top,
            left: s.left,
            right: (s as any).right,
            width: s.width,
            height: s.height,
            transform: `rotate(${s.rotate}deg)`,
          }}
        />
      ))}
    </>
  );
};

export default BulletHoles;
