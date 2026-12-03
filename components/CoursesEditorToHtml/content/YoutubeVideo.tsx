import React, { useEffect } from "react";

// Component to render a YouTube video
export function YouTubeVideo({ url }: { url: string }) {

  const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^\/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|\S*(?:\?|\&)v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/;

  const match = url.match(regex);

  if (!match) {
    return <p className="text-red-500">Invalid YouTube URL</p>;
  }

  const videoId = match[1];

  

  return (
    <div className="w-full flex justify-center">
  <iframe
    className="w-full"
    width="560"
    height="400"
    src={`https://www.youtube.com/embed/${videoId}?rel=0&showinfo=0`}
    title="YouTube video player"
    frameBorder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
  ></iframe>
</div>

  );
}
