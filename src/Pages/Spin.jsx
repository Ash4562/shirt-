// SpinWheel.jsx
import React, { useRef, useState } from "react";
import { gsap } from "gsap";
import Confetti from "react-confetti";
import { useWindowSize } from "@uidotdev/usehooks";
import { MdLocationOn } from "react-icons/md";
import toast, { Toaster } from "react-hot-toast";

const prizes = [
  { label: "Get 15% off on purchase 1500", color: "#FF0A84" },
  { label: "win Rs.200 Voucher", color: "#FFBF00" },
  { label: "Get 10% off on purchase 1000", color: "#7968FF" },
  { label: "win Rs.100 Voucher", color: "#2795F5" },
  { label: "Buy 3 Get 1 Free worth 649", color: "#009C16" },
  { label: "Buy 2 Get 1 Free worth 550", color: "#FF0000" },
  { label: "Buy above 2000 get 150 off", color: "#FF8330" },
  { label: "Buy above 3000 get 200 off", color: "#00897B" },
];

const SpinWheel = ({ onWin, user }) => {
  const wheelRef = useRef(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [hasSpun, setHasSpun] = useState(false);
  const { width, height } = useWindowSize();
  const rotationRef = useRef(0);

  const spin = () => {
    const userId = user || localStorage.getItem("userId"); // check user id from props or localStorage

    if (!userId) {
      toast.error("Please log in to spin the wheel and claim your discount!");
      return;
    }

    if (isSpinning || hasSpun) return;

    setIsSpinning(true);
    setShowConfetti(false);
    setResult(null);

    const extraSpin = Math.random() * 360;
    const newRotation = rotationRef.current + 360 * 5 + extraSpin;

    gsap.to(wheelRef.current, {
      rotation: newRotation,
      duration: 5,
      ease: "power4.out",
      onComplete: () => {
        setIsSpinning(false);
        localStorage.setItem("hasSpun", "true");
        setHasSpun(true);

        rotationRef.current = newRotation;

        const finalRotation = newRotation % 360;
        const adjustedAngle = (90 - finalRotation + 180 + 360) % 360;
        const actualIndex = Math.floor(adjustedAngle / (360 / prizes.length));
        const prizeWonObj = prizes[actualIndex];

        setResult(prizeWonObj);
        localStorage.setItem("spinPrize", JSON.stringify(prizeWonObj));
        if (onWin && prizeWonObj.label !== "Try Again") onWin(prizeWonObj);

        if (prizeWonObj.label !== "Try Again") {
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 8000);
        } else {
          setShowConfetti(false);
        }
      },
    });
  };

  const radius = 170;
  const strokeWidth = 10;
  const svgSize = radius * 2 + strokeWidth;
  const center = svgSize / 2;
  const angleStep = (2 * Math.PI) / prizes.length;

  return (
    <div className="flex flex-col items-center justify-center h-screen font-sans relative overflow-hidden text-black pt-24">
      <Toaster position="top-center" reverseOrder={false} />
      {showConfetti && <Confetti width={width} height={height} recycle={false} />}

      <h1 className="text-3xl font-bold mb-20">Spin the Wheel & Win!</h1>

      <div className="relative w-[390px] h-[390px] rounded-full">
        <div className="absolute -top-8 left-48 transform -translate-x-1/2 z-30 pointer-events-none">
          <MdLocationOn size={40} color="#DC2626" />
        </div>

        <svg
          ref={wheelRef}
          width={svgSize}
          height={svgSize}
          viewBox={`0 0 ${svgSize} ${svgSize}`}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
        >
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="#000"
            strokeWidth={strokeWidth}
          />
          {prizes.map((prize, i) => {
            const startAngle = i * angleStep;
            const endAngle = startAngle + angleStep;
            const x1 = center + radius * Math.cos(startAngle);
            const y1 = center + radius * Math.sin(startAngle);
            const x2 = center + radius * Math.cos(endAngle);
            const y2 = center + radius * Math.sin(endAngle);
            const largeArcFlag = angleStep > Math.PI ? 1 : 0;

            const pathData = `
              M ${center} ${center}
              L ${x1} ${y1}
              A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2}
              Z
            `;

            const textAngleRad = (startAngle + endAngle) / 2;
            const textAngleDeg = (textAngleRad * 180) / Math.PI;
            const textX = center + radius * 0.55 * Math.cos(textAngleRad);
            const textY = center + radius * 0.55 * Math.sin(textAngleRad);

            let rotation = textAngleDeg;
            if (rotation > 90 && rotation < 270) rotation += 180;

            const words = prize.label.split(" ");
            const mid = Math.ceil(words.length / 2);
            const line1 = words.slice(0, mid).join(" ");
            const line2 = words.slice(mid).join(" ");

            return (
              <g key={i}>
                <path d={pathData} fill={prize.color} />
                <text
                  x={textX}
                  y={textY}
                  fill="#fff"
                  fontSize="12"
                  fontWeight="400"
                  textAnchor="middle"
                  alignmentBaseline="middle"
                  transform={`rotate(${rotation} ${textX} ${textY})`}
                  style={{ userSelect: "none" }}
                >
                  <tspan x={textX} dy="0">{line1}</tspan>
                  <tspan x={textX} dy="1.2em">{line2}</tspan>
                </text>
              </g>
            );
          })}

          <circle
            cx={center}
            cy={center}
            r={radius * 0.25}
            fill="#fff"
            stroke="#000"
            strokeWidth={5}
          />
          <text
            x={center}
            y={center}
            textAnchor="middle"
            alignmentBaseline="middle"
            fontWeight="700"
            fontSize="20"
            fill="#000"
            style={{ userSelect: "none" }}
          >
            START
          </text>
        </svg>

        <button
          onClick={spin}
          disabled={isSpinning || hasSpun}
          aria-label="Spin the wheel"
          className={`absolute top-1/2 left-1/2 w-[100px] h-[100px] rounded-full -translate-x-1/2 -translate-y-1/2 focus:outline-none ${
            isSpinning || hasSpun ? "cursor-not-allowed opacity-50" : "cursor-pointer"
          }`}
          style={{ backgroundColor: "transparent" }}
        />
      </div>

      {result && (
        <p
          className="mt-4 text-xl font-bold px-4 py-2 rounded-md"
          style={{
            minWidth: "240px",
            textAlign: "center",
            backgroundColor: result.label === "Try Again" ? "#B91C1C" : result.color,
            color: result.label === "Try Again" ? "#FEE2E2" : "#fff",
          }}
        >
          {result.label === "Try Again" ? "😢 Try Again!" : `🎉 You won: ${result.label}!`}
        </p>
      )}

      {hasSpun && !result && (
        <p className="mt-4 text-lg text-gray-600">You've already spun the wheel</p>
      )}
    </div>
  );
};

export default SpinWheel;
