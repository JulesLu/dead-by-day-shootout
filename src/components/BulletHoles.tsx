const BulletHoles = () => {
  const holes = [
    { top: '8%', left: '12%', size: 14 },
    { top: '15%', right: '8%', size: 12 },
    { top: '35%', left: '5%', size: 16 },
    { top: '52%', right: '10%', size: 13 },
    { top: '68%', left: '88%', size: 15 },
    { top: '78%', left: '7%', size: 11 },
    { top: '42%', right: '4%', size: 10 },
    { top: '88%', right: '15%', size: 14 },
    { top: '22%', left: '92%', size: 12 },
    { top: '60%', left: '3%', size: 13 },
  ];

  const splatters = [
    { top: '7%', left: '10%', width: 35, height: 25, rotate: 20 },
    { top: '34%', left: '3%', width: 40, height: 20, rotate: -15 },
    { top: '51%', right: '8%', width: 30, height: 35, rotate: 45 },
    { top: '77%', left: '5%', width: 25, height: 30, rotate: -30 },
    { top: '87%', right: '13%', width: 35, height: 22, rotate: 10 },
  ];

  // Blood drips originating from bullet holes
  const drips = [
    { top: '9%', left: '12%', height: 45, delay: 0.5, duration: 5 },
    { top: '16%', right: '8.2%', height: 60, delay: 1.2, duration: 6 },
    { top: '36%', left: '5.3%', height: 70, delay: 0, duration: 4.5 },
    { top: '53%', right: '10.2%', height: 55, delay: 2, duration: 5.5 },
    { top: '69%', left: '88.3%', height: 40, delay: 1.5, duration: 4 },
    { top: '79%', left: '7.2%', height: 35, delay: 0.8, duration: 5 },
    { top: '36.5%', left: '5.6%', height: 50, delay: 3, duration: 6.5 },
    { top: '53.5%', right: '9.8%', height: 38, delay: 4, duration: 5 },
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
      {drips.map((d, i) => (
        <div
          key={`drip-${i}`}
          className="blood-drip"
          style={{
            top: d.top,
            left: d.left,
            right: (d as any).right,
            height: d.height,
            animationDelay: `${d.delay}s`,
            animationDuration: `${d.duration}s`,
          }}
        />
      ))}
    </>
  );
};

export default BulletHoles;
