'use client';
import { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

type NarrationView = {
    id: string;
    title?: string | null;
    textContent: string;
    language: string;
    status: string;
    audioMedia?: { id: string; publicUrl?: string | null } | null;
};

export default function NarrationPlayer({ narration }: { narration: NarrationView }) {
    const [speaking, setSpeaking] = useState(false);
    const [speechSupported, setSpeechSupported] = useState(false);
    const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
    const audioUrl = narration.audioMedia?.publicUrl || null;

    useEffect(() => {
        setSpeechSupported(typeof window !== 'undefined' && 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window);
        return () => {
            if (typeof window !== 'undefined' && 'speechSynthesis' in window) window.speechSynthesis.cancel();
            utteranceRef.current = null;
        };
    }, []);

    function toggleSpeech() {
        if (!speechSupported || typeof window === 'undefined') return;
        if (speaking) {
            window.speechSynthesis.cancel();
            setSpeaking(false);
            return;
        }
        const utterance = new SpeechSynthesisUtterance(narration.textContent);
        utterance.lang = narration.language || 'vi-VN';
        utterance.rate = 0.95;
        utterance.onend = () => setSpeaking(false);
        utterance.onerror = () => setSpeaking(false);
        utteranceRef.current = utterance;
        window.speechSynthesis.cancel();
        window.speechSynthesis.speak(utterance);
        setSpeaking(true);
    }

    const pending = narration.status === 'queued' || narration.status === 'processing';
    const failed = narration.status === 'failed';

    return (
        <article className="narration-card">
            <b>{narration.title || 'Thuyết minh hiện vật'}</b>
            <small>
                {narration.language}
                {narration.status !== 'ready' ? ` · ${pending ? 'đang tạo audio' : failed ? 'audio chưa sẵn sàng' : 'chưa có audio'}` : ''}
            </small>
            {audioUrl ? (
                <audio controls preload="none" src={audioUrl}>
                    Trình duyệt không hỗ trợ audio.
                </audio>
            ) : (
                <>
                    <p className="muted">
                        {pending
                            ? 'Audio đang được tạo, nội dung thuyết minh vẫn đọc được bên dưới.'
                            : failed
                              ? 'Chưa tạo được tệp audio. Bạn vẫn có thể nghe bằng giọng đọc của trình duyệt.'
                              : 'Chưa có tệp audio sẵn sàng. Bạn vẫn có thể nghe bằng giọng đọc của trình duyệt.'}
                    </p>
                    {speechSupported && (
                        <button type="button" className="filter-chip narration-speak" onClick={toggleSpeech}>
                            {speaking ? (
                                <>
                                    <Pause size={14} /> Dừng đọc
                                </>
                            ) : (
                                <>
                                    <Play size={14} /> Nghe thuyết minh
                                </>
                            )}
                        </button>
                    )}
                </>
            )}
            <details open>
                <summary>Đọc nội dung thuyết minh</summary>
                <p>{narration.textContent}</p>
            </details>
        </article>
    );
}
