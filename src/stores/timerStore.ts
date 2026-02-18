import { create } from 'zustand';

interface TimerState {
    timeLeft: number;
    isActive: boolean;
    mode: 'focus' | 'shortBreak' | 'longBreak';
    startTimer: () => void;
    pauseTimer: () => void;
    resetTimer: () => void;
    setMode: (mode: 'focus' | 'shortBreak' | 'longBreak') => void;
    tick: () => void;
}

const MODES = {
    focus: 25 * 60,
    shortBreak: 5 * 60,
    longBreak: 15 * 60,
};

export const useTimerStore = create<TimerState>((set, get) => ({
    timeLeft: MODES.focus,
    isActive: false,
    mode: 'focus',

    startTimer: () => set({ isActive: true }),
    pauseTimer: () => set({ isActive: false }),
    resetTimer: () => set({ isActive: false, timeLeft: MODES[get().mode] }),

    setMode: (mode) => set({ mode, timeLeft: MODES[mode], isActive: false }),

    tick: () => {
        const { timeLeft, isActive } = get();
        if (isActive && timeLeft > 0) {
            set({ timeLeft: timeLeft - 1 });
        } else if (timeLeft === 0 && isActive) {
            set({ isActive: false });
            // Could add notification logic here
            new Notification("Daymind Timer", { body: "Time is up!" });
        }
    },
}));
