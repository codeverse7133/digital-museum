import { useEffect, useState } from "react";
import { Pause, Volume2 } from "lucide-react";

interface NarrationPlayerProps {
  text: string;
  audioUrl: string;
}

export default function NarrationPlayer({ text, audioUrl }: NarrationPlayerProps) {
  const [speaking, setSpeaking] = useState(false);
  const speechSupported = typeof window !== "undefined" && "speechSynthesis" in window;

  useEffect(() => {
    return () => {
      if (speechSupported) window.speechSynthesis.cancel();
    };
  }, [speechSupported]);

  useEffect(() => {
    if (speechSupported) window.speechSynthesis.cancel();
    setSpeaking(false);
  }, [text, speechSupported]);

  const toggleSpeech = () => {
    if (!speechSupported) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "vi-VN";
    utterance.rate = 0.95;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  return (
    <div className="rounded-lg border border-border bg-card p-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted-foreground">
          <Volume2 className="h-4 w-4 text-primary" aria-hidden />
          Thuyết minh
        </p>
        {audioUrl ? (
          <audio controls src={audioUrl} className="h-9 max-w-full" preload="none" />
        ) : speechSupported ? (
          <button
            type="button"
            onClick={toggleSpeech}
            className="inline-flex items-center gap-2 rounded-md border border-primary px-4 py-2 text-sm font-medium text-primary hover:bg-primary hover:text-primary-foreground"
          >
            {speaking ? <Pause className="h-4 w-4" aria-hidden /> : <Volume2 className="h-4 w-4" aria-hidden />}
            {speaking ? "Dừng đọc" : "Nghe thuyết minh"}
          </button>
        ) : (
          <p className="text-xs text-muted-foreground">Trình duyệt này không hỗ trợ đọc thuyết minh.</p>
        )}
      </div>
      <p className="mt-4 leading-relaxed text-foreground/90">{text}</p>
      {!audioUrl && speechSupported && (
        <p className="mt-3 text-xs text-muted-foreground">Giọng đọc do trình duyệt tạo ra. Có thể khác giọng thuyết minh chính thức.</p>
      )}
    </div>
  );
}
