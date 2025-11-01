"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Spinner } from "@/components/ui/spinner";

interface CameraCaptureProps {
  onCapture: (image: { dataUrl: string; mimeType: string }) => void;
}

export function CameraCapture({ onCapture }: CameraCaptureProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const [active, setActive] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => stopCamera();
  }, []);

  async function startCamera() {
    if (active) return;
    setLoading(true);
    setError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment" } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setActive(true);
    } catch (err) {
      console.error(err);
      setError("Could not access camera");
    } finally {
      setLoading(false);
    }
  }

  function stopCamera() {
    streamRef.current?.getTracks().forEach((track) => track.stop());
    streamRef.current = null;
    setActive(false);
  }

  function captureFrame() {
    if (!videoRef.current) return;
    const video = videoRef.current;
    const canvas = document.createElement("canvas");
    const ratio = video.videoWidth / video.videoHeight || 1;
    canvas.width = 1080;
    canvas.height = 1080 / ratio;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    const dataUrl = canvas.toDataURL("image/jpeg", 0.92);
    onCapture({ dataUrl, mimeType: "image/jpeg" });
  }

  return (
    <div className="space-y-4 rounded-3xl border border-slate-700/60 bg-slate-900/60 p-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-white">Live camera capture</h3>
        {active ? (
          <Button size="sm" variant="ghost" onClick={stopCamera}>
            Stop
          </Button>
        ) : (
          <Button size="sm" onClick={startCamera} disabled={loading}>
            {loading ? "Starting..." : "Enable camera"}
          </Button>
        )}
      </div>
      <div className="relative overflow-hidden rounded-2xl border border-slate-700/60 bg-slate-950/80">
        {loading ? (
          <div className="flex h-64 items-center justify-center">
            <Spinner />
          </div>
        ) : (
          <video ref={videoRef} playsInline muted className="h-64 w-full object-cover" />
        )}
        {active ? (
          <div className="absolute inset-x-0 bottom-4 flex justify-center">
            <Button size="lg" variant="secondary" onClick={captureFrame}>
              Capture frame
            </Button>
          </div>
        ) : null}
      </div>
      {error ? <p className="text-sm text-rose-400">{error}</p> : null}
      <p className="text-xs text-slate-400">
        Capture multiple angles to build a perfect recognition dataset. We auto-optimize lighting upon upload.
      </p>
    </div>
  );
}
