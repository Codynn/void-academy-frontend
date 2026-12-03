import { semi_poppins } from '@/lib/fonts'
import confetti from 'canvas-confetti'
import React, { useEffect } from 'react'

const XPShow = ({gainedXp}:{gainedXp:number}) => {
  return (
    <>
      <div className="w-full flex flex-col justify-between h-auto align-items items-center mt-10 sm:mt-4">
        <div className={`text-xl ${semi_poppins.className}`}>
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-[#00F0FF] to-[#3B4FFF]">
            XP
          </span>{" "}
          + {gainedXp}
        </div>
        <span className="text-[80px] mb-4 drop-shadow-2xl">🎉</span>

        <p className={`sm:text-[22px] ${semi_poppins.className}`}>
          <span className="text-[#56E08D]">Correct!!</span> Proceed to the next
          Page
        </p>
      </div>
      <ConfettiSideCannons />
     
    </>
  )
}

export default XPShow


// ConfettiShowcase
function ConfettiSideCannons() {
    useEffect(() => {
      const end = Date.now() + 0.8 * 1000; // 0.8 seconds
      const colors = ["#a786ff", "#fd8bbc", "#eca184", "#f8deb1"];
   
      const frame = () => {
        if (Date.now() > end) return;
  
        confetti({
          particleCount: 2,
          angle: 60,
          spread: 55,
          startVelocity: 60,
          origin: { x: 0, y: 0.5 },
          colors: colors,
        });
        confetti({
          particleCount: 2,
          angle: 120,
          spread: 55,
          startVelocity: 60,
          origin: { x: 1, y: 0.5 },
          colors: colors,
        });
   
        requestAnimationFrame(frame);
      };
  
      frame();
    }, []); // Empty dependency array to run only on component mount
  
    return null; // No button needed anymore
  }
  