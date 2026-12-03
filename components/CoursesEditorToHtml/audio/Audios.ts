'use client'
// components/CoursesEditorToHtml/audio/Audios.ts
import { useEffect, useState } from 'react';

const useAudio = () => {
  const [buttonAudio, setButtonAudio] = useState<HTMLAudioElement | null>(null);
  const [finalPageAudio, setFinalPageAudio] = useState<HTMLAudioElement | null>(null);
  const [errorAudio, setErrorAudio] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const button = new Audio("/audio/happy-pop-3-185288.mp3");
      button.volume = 0.5;
      setButtonAudio(button);

      const finalPage = new Audio("/audio/success-1-6297.mp3");
      finalPage.volume = 0.25;
      setFinalPageAudio(finalPage);

      const error = new Audio("/audio/error-10-206498.mp3");
      error.volume = 0.5;
      setErrorAudio(error);
    }
  }, []);

  return { buttonAudio, finalPageAudio, errorAudio };
};

export default useAudio;

