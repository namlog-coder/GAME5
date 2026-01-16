
import React, { useState, useEffect } from 'react';
import { GameState, Level, GameObject } from './types';
import { LEVELS } from './constants';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('INTRO');
  const [currentLevelIdx, setCurrentLevelIdx] = useState(0);
  const [currentPromptIdx, setCurrentPromptIdx] = useState(0);
  const [feedback, setFeedback] = useState<{ message: string; type: 'success' | 'error' | null }>({ message: '', type: null });
  const [score, setScore] = useState(0);
  const [foundIds, setFoundIds] = useState<string[]>([]);

  const currentLevel = LEVELS[currentLevelIdx];
  const targetObjectId = currentLevel.requiredShapes[currentPromptIdx];
  const targetObject = currentLevel.objects.find(o => o.id === targetObjectId);

  const startGame = () => {
    setGameState('PLAYING');
    setCurrentLevelIdx(0);
    setCurrentPromptIdx(0);
    setScore(0);
    setFoundIds([]);
  };

  const handleObjectClick = (obj: GameObject) => {
    if (gameState !== 'PLAYING') return;

    if (obj.id === targetObjectId) {
      setScore(prev => prev + 10);
      setFoundIds(prev => [...prev, obj.id]);
      setFeedback({ 
        message: `Rất giỏi! Em đã tìm đúng ${obj.shapeType} (${obj.name})`, 
        type: 'success' 
      });

      setTimeout(() => {
        setFeedback({ message: '', type: null });
        if (currentPromptIdx + 1 < currentLevel.requiredShapes.length) {
          setCurrentPromptIdx(prev => prev + 1);
        } else {
          if (currentLevelIdx + 1 < LEVELS.length) {
            setGameState('LEVEL_COMPLETE');
          } else {
            setGameState('GAME_OVER');
          }
        }
      }, 2000);
    } else {
      setFeedback({ message: 'Em thử lại nhé! Hãy quan sát kỹ hơn.', type: 'error' });
      setTimeout(() => {
        setFeedback({ message: '', type: null });
      }, 1500);
    }
  };

  const nextLevel = () => {
    setCurrentLevelIdx(prev => prev + 1);
    setCurrentPromptIdx(0);
    setFoundIds([]);
    setGameState('PLAYING');
  };

  // Helper to render realistic details over SVG objects
  const renderDetails = (obj: GameObject) => {
    switch(obj.id) {
      case 'clock':
        return (
          <>
            <circle cx="40" cy="40" r="32" fill="white" />
            {[...Array(12)].map((_, i) => (
              <text key={i} x={40 + 25 * Math.sin(i * Math.PI / 6)} y={43 - 25 * Math.cos(i * Math.PI / 6)} fontSize="6" textAnchor="middle" fontWeight="bold">{i === 0 ? 12 : i}</text>
            ))}
            <line x1="40" y1="40" x2="40" y2="20" stroke="black" strokeWidth="2" strokeLinecap="round" />
            <line x1="40" y1="40" x2="55" y2="40" stroke="black" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="40" cy="40" r="2" fill="black" />
          </>
        );
      case 'book':
        return (
          <>
            <rect x="5" y="5" width="90" height="120" fill="white" fillOpacity="0.3" rx="2" />
            <rect x="15" y="20" width="70" height="10" fill="white" rx="2" />
            <text x="50" y="80" fontSize="14" textAnchor="middle" fill="white" fontWeight="bold">TOÁN 1</text>
            <rect x="15" y="100" width="50" height="4" fill="white" fillOpacity="0.5" rx="1" />
          </>
        );
      case 'frame':
        return (
          <>
            <rect x="10" y="10" width="90" height="90" fill="#e2e8f0" />
            <path d="M 20 80 Q 50 20 90 80" fill="#93c5fd" />
            <circle cx="40" cy="35" r="8" fill="#fde047" />
          </>
        );
      case 'roof':
        return (
          <>
            <path d="M 30 110 L 210 110" stroke="white" strokeWidth="2" strokeDasharray="10,5" />
            <path d="M 60 80 L 180 80" stroke="white" strokeWidth="2" strokeDasharray="10,5" />
            <path d="M 90 50 L 150 50" stroke="white" strokeWidth="2" strokeDasharray="10,5" />
          </>
        );
      case 'door':
        return (
          <>
            <circle cx="55" cy="55" r="4" fill="#fbbf24" stroke="#78350f" strokeWidth="1" />
            <rect x="10" y="10" width="50" height="90" fill="none" stroke="#78350f" strokeWidth="1" strokeOpacity="0.3" />
          </>
        );
      case 'sun':
        return (
          <>
            {[...Array(8)].map((_, i) => (
              <line 
                key={i} 
                x1={40 + 40 * Math.sin(i * Math.PI / 4)} 
                y1={40 + 40 * Math.cos(i * Math.PI / 4)} 
                x2={40 + 60 * Math.sin(i * Math.PI / 4)} 
                y2={40 + 60 * Math.cos(i * Math.PI / 4)} 
                stroke="#fbbf24" 
                strokeWidth="4" 
                strokeLinecap="round"
              />
            ))}
          </>
        );
      case 'window_sq':
        return (
          <>
            <rect x="5" y="5" width="70" height="70" fill="white" fillOpacity="0.4" />
            <line x1="40" y1="0" x2="40" y2="80" stroke="white" strokeWidth="4" />
            <line x1="0" y1="40" x2="80" y2="40" stroke="white" strokeWidth="4" />
          </>
        );
      case 'soccer_ball':
        return (
          <>
            <circle cx="35" cy="35" r="33" fill="none" stroke="#e2e8f0" strokeWidth="1" />
            <path d="M 35 15 L 45 25 L 40 40 L 30 40 L 25 25 Z" fill="#1e293b" />
            <line x1="35" y1="15" x2="35" y2="0" stroke="#1e293b" strokeWidth="1" />
            <line x1="45" y1="25" x2="65" y2="15" stroke="#1e293b" strokeWidth="1" />
            <line x1="40" y1="40" x2="55" y2="60" stroke="#1e293b" strokeWidth="1" />
            <line x1="30" y1="40" x2="15" y2="60" stroke="#1e293b" strokeWidth="1" />
            <line x1="25" y1="25" x2="5" y2="15" stroke="#1e293b" strokeWidth="1" />
          </>
        );
      case 'traffic_sign':
        return (
          <>
            <path d="M 40 10 L 70 70 L 10 70 Z" fill="none" stroke="black" strokeWidth="4" />
            <rect x="36" y="30" width="8" height="25" fill="black" rx="2" />
            <circle cx="40" cy="62" r="4" fill="black" />
          </>
        );
      case 'park_bench':
        return (
          <>
            <rect x="0" y="5" width="160" height="5" fill="#475569" />
            <rect x="20" y="45" width="10" height="20" fill="#334155" />
            <rect x="130" y="45" width="10" height="20" fill="#334155" />
          </>
        );
      case 'gift_box':
        return (
          <>
            <rect x="25" y="0" width="10" height="60" fill="#fdf2f8" fillOpacity="0.8" />
            <rect x="0" y="25" width="60" height="10" fill="#fdf2f8" fillOpacity="0.8" />
            <path d="M 30 5 Q 15 -15 0 5 Q 15 15 30 5" fill="#fdf2f8" />
            <path d="M 30 5 Q 45 -15 60 5 Q 45 15 30 5" fill="#fdf2f8" />
          </>
        );
      case 'pizza_slice':
        return (
          <>
            <path d="M 25 0 Q 35 -5 50 50" fill="none" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
            <circle cx="20" cy="30" r="4" fill="#ef4444" />
            <circle cx="35" cy="40" r="3" fill="#ef4444" />
            <circle cx="15" cy="45" r="3" fill="#ef4444" />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4">
      <div className="w-full max-w-4xl bg-white rounded-3xl shadow-2xl overflow-hidden relative border-8 border-yellow-400">
        
        {gameState === 'INTRO' && (
          <div className="p-8 text-center bg-blue-100 min-h-[500px] flex flex-col items-center justify-center">
            <h1 className="text-5xl font-bold text-blue-600 mb-6 drop-shadow-md">TÌM HÌNH BỊ ẨN</h1>
            <div className="w-64 h-64 bg-white rounded-full flex items-center justify-center mb-8 shadow-inner border-8 border-blue-200">
                <svg viewBox="0 0 100 100" className="w-40 h-40">
                    <circle cx="20" cy="20" r="15" fill="#f87171" />
                    <rect x="55" y="5" width="30" height="30" fill="#60a5fa" />
                    <path d="M 25 55 L 45 90 L 5 90 Z" fill="#fbbf24" />
                    <rect x="60" y="60" width="25" height="35" fill="#34d399" />
                </svg>
            </div>
            <p className="text-2xl text-gray-700 mb-10 max-w-lg">
              Chào mừng các bạn nhỏ! Hãy cùng tìm các đồ vật có hình <b>Vuông, Tròn, Tam Giác</b> và <b>Chữ Nhật</b> nhé.
            </p>
            <button 
              onClick={startGame}
              className="bg-yellow-400 hover:bg-yellow-500 text-blue-800 font-bold py-4 px-12 rounded-full text-3xl shadow-lg transform transition hover:scale-105 active:scale-95"
            >
              CHƠI NGAY 🎉
            </button>
          </div>
        )}

        {gameState === 'LEVEL_COMPLETE' && (
          <div className="p-8 text-center bg-green-100 min-h-[500px] flex flex-col items-center justify-center">
            <h2 className="text-5xl font-bold text-green-600 mb-4 animate-bounce">XUẤT SẮC!</h2>
            <p className="text-2xl text-gray-700 mb-8">Em đã hoàn thành xuất sắc {currentLevel.title}</p>
            <button 
              onClick={nextLevel}
              className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-12 rounded-full text-2xl shadow-lg transform transition hover:scale-105"
            >
              SANG MÀN TIẾP THEO ➔
            </button>
          </div>
        )}

        {gameState === 'GAME_OVER' && (
          <div className="p-8 text-center bg-yellow-100 min-h-[500px] flex flex-col items-center justify-center">
            <h2 className="text-6xl font-bold text-orange-500 mb-4">CHIẾN THẮNG! 🏆</h2>
            <p className="text-2xl text-gray-700 mb-2">Em thật là một nhà toán học tài ba!</p>
            <p className="text-4xl font-bold text-blue-600 mb-10">Điểm số: {score}</p>
            <button 
              onClick={startGame}
              className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 px-12 rounded-full text-2xl shadow-lg transform transition hover:scale-105"
            >
              CHƠI LẠI ↺
            </button>
          </div>
        )}

        {gameState === 'PLAYING' && (
          <div className={`relative w-full h-[600px] ${currentLevel.sceneBackground} flex flex-col transition-colors duration-700`}>
            <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-20">
              <div className="bg-white/90 border-2 border-blue-400 px-4 py-2 rounded-full font-bold text-blue-600 shadow-md">
                {currentLevel.title}
              </div>
              <div className="bg-white/90 border-2 border-orange-400 px-4 py-2 rounded-full font-bold text-orange-600 shadow-md">
                Điểm: {score}
              </div>
            </div>

            <div className="w-full bg-white/95 p-4 shadow-sm z-10 flex items-center justify-center min-h-[110px] border-b-4 border-yellow-300 mt-14">
              <h3 className="text-3xl font-bold text-center text-gray-800">
                Hãy tìm <span className="text-blue-600 underline decoration-yellow-400 decoration-4">{targetObject?.shapeType}</span>
                <br />
                <span className="text-xl text-emerald-600 font-semibold">(Gợi ý: {targetObject?.name})</span>
              </h3>
            </div>

            <div className="flex-1 relative overflow-hidden cursor-pointer select-none">
              <svg viewBox="0 0 800 500" className="w-full h-full drop-shadow-lg">
                <rect x="0" y="420" width="800" height="80" fill="#94a3b8" fillOpacity="0.1" />
                
                {currentLevel.objects.map((obj) => (
                  <g 
                    key={obj.id} 
                    transform={`translate(${(obj.x / 100) * 800}, ${(obj.y / 100) * 500}) rotate(${obj.rotation || 0})`}
                    onClick={() => handleObjectClick(obj)}
                    className="cursor-pointer group"
                  >
                    <path 
                      d={obj.path} 
                      fill={obj.color} 
                      className={`transition-all duration-300 ${
                        foundIds.includes(obj.id) ? 'opacity-30 grayscale blur-[1px]' : 'hover:scale-105 hover:brightness-110 active:scale-95'
                      }`}
                      stroke="rgba(0,0,0,0.1)"
                      strokeWidth="2"
                    />
                    
                    {!foundIds.includes(obj.id) && (
                        <g pointerEvents="none">
                            {renderDetails(obj)}
                        </g>
                    )}
                  </g>
                ))}
              </svg>

              {feedback.message && (
                <div className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none">
                  <div className={`px-10 py-8 rounded-full shadow-2xl text-white text-3xl font-bold transform scale-125 animate-bounce-gentle border-8 border-white ${
                    feedback.type === 'success' ? 'bg-gradient-to-r from-green-400 to-emerald-500' : 'bg-gradient-to-r from-red-400 to-rose-500'
                  }`}>
                    {feedback.message}
                    {feedback.type === 'success' && <span className="ml-2">🌟</span>}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 text-center text-gray-600 max-w-2xl px-4 bg-white/50 py-4 rounded-2xl border border-white">
        <p className="text-base font-bold text-blue-700">Tên tác giả: Nguyễn Nhật Quỳnh - Trường TH Kim Đồng</p>
        <div className="flex flex-wrap justify-center gap-6 mt-4">
            <div className="flex items-center group"><div className="w-4 h-4 bg-red-400 rounded-full mr-2 shadow-sm group-hover:scale-125 transition-transform"></div> <span className="font-semibold">Hình Tròn</span></div>
            <div className="flex items-center group"><div className="w-4 h-4 bg-blue-400 mr-2 shadow-sm group-hover:scale-125 transition-transform"></div> <span className="font-semibold">Hình Vuông</span></div>
            <div className="flex items-center group"><div className="w-4 h-4 bg-green-400 mr-2 shadow-sm group-hover:scale-125 transition-transform" style={{clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'}}></div> <span className="font-semibold">Hình Tam Giác</span></div>
            <div className="flex items-center group"><div className="w-6 h-4 bg-yellow-400 mr-2 shadow-sm group-hover:scale-125 transition-transform"></div> <span className="font-semibold">Hình Chữ Nhật</span></div>
        </div>
      </div>
    </div>
  );
};

export default App;
