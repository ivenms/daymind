import { useEffect } from 'react';
import { useTimerStore } from '../../stores/timerStore';
import { Play, Pause, RotateCcw } from 'lucide-react';
import clsx from 'clsx';

export function Timer() {
    const { timeLeft, isActive, mode, startTimer, pauseTimer, resetTimer, setMode, tick } = useTimerStore();

    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;
        if (isActive) {
            interval = setInterval(tick, 1000);
        }
        return () => clearInterval(interval);
    }, [isActive, tick]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    useEffect(() => {
        // Request notification permission on mount
        if (Notification.permission === 'default') {
            Notification.requestPermission();
        }
    }, []);

    return (
        <div className="flex flex-col items-center justify-center p-8">
            <div className="flex bg-gray-100 p-1 rounded-lg mb-8">
                {(['focus', 'shortBreak', 'longBreak'] as const).map((m) => (
                    <button
                        key={m}
                        onClick={() => setMode(m)}
                        className={clsx(
                            "px-4 py-2 rounded-md text-sm font-medium transition-all capitalize",
                            mode === m ? "bg-white shadow-sm text-blue-600" : "text-gray-500 hover:text-gray-700"
                        )}
                    >
                        {m.replace(/([A-Z])/g, ' $1').trim()}
                    </button>
                ))}
            </div>

            <div className="text-9xl font-mono text-gray-900 mb-12 tracking-tighter">
                {formatTime(timeLeft)}
            </div>

            <div className="flex items-center gap-6">
                <button
                    onClick={isActive ? pauseTimer : startTimer}
                    className={clsx(
                        "h-20 w-20 rounded-full flex items-center justify-center transition-all shadow-lg hover:shadow-xl hover:scale-105 active:scale-95",
                        isActive ? "bg-white border-2 border-red-100 text-red-500" : "bg-blue-600 text-white"
                    )}
                >
                    {isActive ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
                </button>

                <button
                    onClick={resetTimer}
                    className="h-14 w-14 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center hover:bg-gray-200 transition-colors"
                >
                    <RotateCcw size={20} />
                </button>
            </div>
        </div>
    );
}
