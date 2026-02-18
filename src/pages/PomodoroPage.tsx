import { Timer } from '../components/pomodoro/Timer';

export function PomodoroPage() {
    return (
        <div className="max-w-xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Focus Timer</h2>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200">
                <Timer />
            </div>
        </div>
    );
}
