import { useState, useEffect, useRef } from 'react';

// --- Inline Icons ---
const UploadCloud = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242" />
        <path d="M12 12v9" />
        <path d="m16 16-4-4-4 4" />
    </svg>
);

const Wand2 = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72Z" />
        <path d="m14 7 3 3" />
        <path d="M5 6v4" />
        <path d="M19 14v4" />
        <path d="M10 2v2" />
        <path d="M7 8H3" />
        <path d="M21 16h-4" />
        <path d="M11 3H9" />
    </svg>
);

const Download = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="7 10 12 15 17 10" />
        <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
);

const RefreshCcw = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
        <path d="M3 3v5h5" />
        <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
        <path d="M16 16h5v5" />
    </svg>
);

const ImagePlus = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7" />
        <line x1="16" x2="22" y1="5" y2="5" />
        <line x1="19" x2="19" y1="2" y2="8" />
        <circle cx="9" cy="9" r="2" />
        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
    </svg>
);

const Sliders = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <line x1="4" x2="4" y1="21" y2="14" />
        <line x1="4" x2="4" y1="10" y2="3" />
        <line x1="12" x2="12" y1="21" y2="12" />
        <line x1="12" x2="12" y1="8" y2="3" />
        <line x1="20" x2="20" y1="21" y2="16" />
        <line x1="20" x2="20" y1="12" y2="3" />
        <line x1="2" x2="6" y1="14" y2="14" />
        <line x1="10" x2="14" y1="8" y2="8" />
        <line x1="18" x2="22" y1="16" y2="16" />
    </svg>
);

const Eye = ({ size = 24, className = "" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
    </svg>
);

// --- App Component ---
export default function App() {
    const canvasRef = useRef(null);
    const hiddenImageRef = useRef(null);
    const fileInputRef = useRef(null);
    
    const [imageSrc, setImageSrc] = useState(null);
    const [settings, setSettings] = useState({
        brightness: 100,
        contrast: 100,
        saturate: 100,
        sepia: 0,
        grayscale: 0,
        hueRotate: 0,
    });
    const [isProcessing, setIsProcessing] = useState(false);
    const [isComparing, setIsComparing] = useState(false);
    const [histogramData, setHistogramData] = useState({ r: [], g: [], b: [] });

    // Draw image to canvas whenever settings or image changes
    useEffect(() => {
        if (!imageSrc || !canvasRef.current || !hiddenImageRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d', { willReadFrequently: true });
        const img = hiddenImageRef.current;

        // Set canvas size to match image aspect ratio
        canvas.width = img.width;
        canvas.height = img.height;
        
        // Apply filters (or none if comparing)
        if (isComparing) {
            ctx.filter = 'none';
        } else {
            const filterString = `
                brightness(${settings.brightness}%) 
                contrast(${settings.contrast}%) 
                saturate(${settings.saturate}%) 
                sepia(${settings.sepia}%) 
                grayscale(${settings.grayscale}%) 
                hue-rotate(${settings.hueRotate}deg)
            `;
            ctx.filter = filterString;
        }
        
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        
        // Reset filter for other operations if needed
        ctx.filter = 'none';

        // Calculate Histogram (only if not dragging sliders too fast to save perf)
        calculateHistogram(ctx, canvas.width, canvas.height);

    }, [imageSrc, settings, isComparing]);

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // Security Check: Limit file size to 10MB
        if (file.size > 10 * 1024 * 1024) {
            alert("File too large. Maximum size is 10MB.");
            return;
        }

        const reader = new FileReader();
        reader.onload = (event) => {
            const img = new Image();
            img.onload = () => {
                setImageSrc(img.src);
                setSettings({
                    brightness: 100,
                    contrast: 100,
                    saturate: 100,
                    sepia: 0,
                    grayscale: 0,
                    hueRotate: 0,
                });
            };
            img.src = event.target.result;
            hiddenImageRef.current = img;
        };
        reader.readAsDataURL(file);
    };

    const calculateHistogram = (ctx, width, height) => {
        const sampleSize = 300; 
        const scale = sampleSize / width;
        const h = Math.round(height * scale);
        
        const osc = new OffscreenCanvas(sampleSize, h);
        const osCtx = osc.getContext('2d');
        osCtx.drawImage(ctx.canvas, 0, 0, sampleSize, h);
        
        const imageData = osCtx.getImageData(0, 0, sampleSize, h).data;
        const r = new Array(256).fill(0);
        const g = new Array(256).fill(0);
        const b = new Array(256).fill(0);

        for (let i = 0; i < imageData.length; i += 4) {
            r[imageData[i]]++;
            g[imageData[i + 1]]++;
            b[imageData[i + 2]]++;
        }
        
        const max = Math.max(...r, ...g, ...b);
        setHistogramData({
            r: r.map(v => v / max),
            g: g.map(v => v / max),
            b: b.map(v => v / max)
        });
    };

    const autoGrade = () => {
        setIsProcessing(true);
        
        // Simulate processing to show feedback
        setTimeout(() => {
            const canvas = canvasRef.current;
            const ctx = canvas.getContext('2d');
            
            // 1. Analyze Raw Image (without current filters)
            const osc = new OffscreenCanvas(200, 200); 
            const osCtx = osc.getContext('2d');
            osCtx.drawImage(hiddenImageRef.current, 0, 0, 200, 200);
            const data = osCtx.getImageData(0, 0, 200, 200).data;
            
            const luminanceList = [];
            let totalSat = 0;
            const pixelCount = data.length / 4;

            for(let i=0; i<data.length; i+=4) {
                const r = data[i];
                const g = data[i+1];
                const b = data[i+2];

                // Perceived Luminance (Rec. 601)
                const lum = 0.299*r + 0.587*g + 0.114*b;
                luminanceList.push(lum);

                // Saturation (HSV approximation)
                const max = Math.max(r, g, b);
                const min = Math.min(r, g, b);
                const delta = max - min;
                let sat = 0;
                if (max !== 0) {
                    sat = delta / max;
                }
                totalSat += sat;
            }
            
            // --- ALGORITHM: Histogram Percentile Stretching & Normalization ---
            luminanceList.sort((a, b) => a - b);
            const p5 = luminanceList[Math.floor(pixelCount * 0.05)];
            const p50 = luminanceList[Math.floor(pixelCount * 0.50)]; // Median
            const p95 = luminanceList[Math.floor(pixelCount * 0.95)];
            
            const currentDynamicRange = p95 - p5;
            let targetContrast = 100;
            if (currentDynamicRange < 180) {
                targetContrast = (200 / (currentDynamicRange || 1)) * 100;
            } 
            targetContrast = Math.min(160, Math.max(90, targetContrast));

            // Adaptive Exposure (Brightness)
            let targetBrightness = 100;
            if (p50 < 100) {
                 targetBrightness = 100 + ((120 - p50) * 0.8); 
            } else if (p50 > 160) {
                targetBrightness = 100 - ((p50 - 150) * 0.5);
            }
            
            // Saturation Normalization
            const avgSat = totalSat / pixelCount;
            let targetSat = 100;
            if (avgSat < 0.20) {
                targetSat = 100 + ((0.35 - avgSat) * 100 * 1.5); 
            } else if (avgSat > 0.55) {
                targetSat = 100 - ((avgSat - 0.55) * 100 * 0.8);
            }

            // White Balance (Gray World - Simplified)
            let sumR = 0, sumB = 0;
            for(let i=0; i<data.length; i+=4) { sumR+=data[i]; sumB+=data[i+2]; }
            const avgR = sumR/pixelCount;
            const avgB = sumB/pixelCount;
            
            let targetSepia = 0;
            if (avgB > avgR + 20) {
                targetSepia = Math.min(30, (avgB - avgR) * 0.5);
            }

            setSettings({
                brightness: Math.round(targetBrightness),
                contrast: Math.round(targetContrast),
                saturate: Math.round(targetSat),
                sepia: Math.round(targetSepia),
                grayscale: 0,
                hueRotate: 0 
            });
            
            setIsProcessing(false);
        }, 600);
    };

    const updateSetting = (key, value) => {
        setSettings(prev => ({ ...prev, [key]: parseFloat(value) }));
    };

    const downloadImage = () => {
        if (!canvasRef.current) return;
        const link = document.createElement('a');
        link.download = 'lumina-export.png';
        link.href = canvasRef.current.toDataURL();
        link.click();
    };

    // Histogram visual component
    const Histogram = ({ data }) => {
        return (
            <div className="h-24 flex items-end gap-[1px] w-full opacity-80 mix-blend-screen bg-slate-900/50 rounded-lg p-2 border border-slate-700">
                {data.r.map((val, i) => {
                    if (i % 4 !== 0) return null; // Downsample for DOM performance
                    return (
                        <div key={i} className="flex-1 flex flex-col justify-end h-full">
                            <div className="w-full bg-red-500/50 mix-blend-screen" style={{ height: `${data.r[i] * 100}%` }}></div>
                            <div className="w-full bg-green-500/50 mix-blend-screen -mt-full" style={{ height: `${data.g[i] * 100}%` }}></div>
                            <div className="w-full bg-blue-500/50 mix-blend-screen -mt-full" style={{ height: `${data.b[i] * 100}%` }}></div>
                        </div>
                    )
                })}
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-[#09090b] text-zinc-100 flex flex-col md:flex-row">
            
            {/* Sidebar / Controls */}
            <div className="w-full md:w-80 bg-zinc-900 border-r border-zinc-800 p-6 flex flex-col gap-8 h-auto md:h-screen overflow-y-auto shrink-0 z-10">
                <div>
                    <div className="flex items-center gap-2 mb-2">
                        <div className="p-2 bg-indigo-600 rounded-lg">
                            <Sliders size={20} />
                        </div>
                        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-purple-400">Lumina</h1>
                    </div>
                    <p className="text-xs text-zinc-500">AI-Powered Color Grading</p>
                </div>

                {/* File Actions */}
                <div className="flex gap-2">
                    <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="flex-1 flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 p-3 rounded-lg text-sm font-medium transition-colors border border-zinc-700"
                    >
                        <ImagePlus size={16} />
                        Open
                    </button>
                    <input 
                        type="file" 
                        ref={fileInputRef} 
                        onChange={handleImageUpload} 
                        className="hidden" 
                        accept="image/*"
                    />
                    
                    <button 
                        onClick={downloadImage}
                        disabled={!imageSrc}
                        className="flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 p-3 rounded-lg text-sm font-medium transition-colors border border-zinc-700 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Download size={16} />
                    </button>
                </div>
                
                {/* Compare Button */}
                <button
                    onMouseDown={() => setIsComparing(true)}
                    onMouseUp={() => setIsComparing(false)}
                    onMouseLeave={() => setIsComparing(false)}
                    onTouchStart={() => setIsComparing(true)}
                    onTouchEnd={() => setIsComparing(false)}
                    disabled={!imageSrc}
                    className={`w-full flex items-center justify-center gap-2 p-3 rounded-lg text-sm font-medium transition-all border ${
                        isComparing 
                        ? 'bg-indigo-600 border-indigo-500 text-white shadow-inner scale-[0.98]' 
                        : 'bg-zinc-800 hover:bg-zinc-700 border-zinc-700 text-zinc-300'
                    } disabled:opacity-50 disabled:cursor-not-allowed select-none`}
                >
                    <Eye size={16} />
                    {isComparing ? 'Showing Original' : 'Hold to Compare'}
                </button>

                {/* Histogram */}
                {imageSrc && (
                    <div className="space-y-2">
                        <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider">Histogram Analysis</label>
                        <Histogram data={histogramData} />
                    </div>
                )}

                {/* Auto Grade */}
                <div className="p-4 bg-gradient-to-br from-indigo-900/50 to-purple-900/50 border border-indigo-500/30 rounded-xl">
                    <button
                        onClick={autoGrade}
                        disabled={!imageSrc || isProcessing}
                        className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white p-3 rounded-lg font-medium transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <Wand2 size={18} className={isProcessing ? "animate-spin" : ""} />
                        {isProcessing ? "Analyzing..." : "AI Auto-Grade"}
                    </button>
                    <p className="text-[10px] text-center mt-2 text-indigo-300/70">Analyzes levels, white balance & dynamic range</p>
                </div>

                {/* Sliders */}
                <div className="space-y-6">
                    <div className="space-y-4">
                        <label className="text-xs font-semibold text-zinc-500 uppercase tracking-wider flex justify-between">
                            Settings
                            <button 
                                onClick={() => setSettings({ brightness: 100, contrast: 100, saturate: 100, sepia: 0, grayscale: 0, hueRotate: 0 })}
                                className="text-zinc-400 hover:text-white"
                                title="Reset"
                            >
                                <RefreshCcw size={12} />
                            </button>
                        </label>

                        <div className="space-y-1">
                            <div className="flex justify-between text-xs text-zinc-400">
                                <span>Brightness</span>
                                <span>{settings.brightness}%</span>
                            </div>
                            <input type="range" min="0" max="200" value={settings.brightness} onChange={(e) => updateSetting('brightness', e.target.value)} className="w-full h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer slider-thumb" />
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between text-xs text-zinc-400">
                                <span>Contrast</span>
                                <span>{settings.contrast}%</span>
                            </div>
                            <input type="range" min="0" max="200" value={settings.contrast} onChange={(e) => updateSetting('contrast', e.target.value)} className="w-full h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer slider-thumb" />
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between text-xs text-zinc-400">
                                <span>Saturation</span>
                                <span>{settings.saturate}%</span>
                            </div>
                            <input type="range" min="0" max="200" value={settings.saturate} onChange={(e) => updateSetting('saturate', e.target.value)} className="w-full h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer slider-thumb" />
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between text-xs text-zinc-400">
                                <span>Hue Rotate</span>
                                <span>{settings.hueRotate}°</span>
                            </div>
                            <input type="range" min="0" max="360" value={settings.hueRotate} onChange={(e) => updateSetting('hueRotate', e.target.value)} className="w-full h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer slider-thumb" />
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between text-xs text-zinc-400">
                                <span>Warmth (Sepia)</span>
                                <span>{settings.sepia}%</span>
                            </div>
                            <input type="range" min="0" max="100" value={settings.sepia} onChange={(e) => updateSetting('sepia', e.target.value)} className="w-full h-1 bg-zinc-700 rounded-lg appearance-none cursor-pointer slider-thumb" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Canvas Area */}
            <div className="flex-1 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIyMCIgaGVpZ2h0PSIyMCIgZmlsbD0iIzE4MTgxYiI+PHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiB4PSIwIiB5PSIwIiAvPjxyZWN0IHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgeD0iMTAiIHk9IjEwIiAvPjwvc3ZnPg==')] flex items-center justify-center p-8 relative overflow-hidden">
                
                {!imageSrc && (
                    <div 
                        onClick={() => fileInputRef.current?.click()}
                        className="border-2 border-dashed border-zinc-700 rounded-2xl p-12 flex flex-col items-center justify-center text-zinc-500 cursor-pointer hover:border-indigo-500 hover:text-indigo-400 transition-all bg-zinc-900/80 backdrop-blur-sm"
                    >
                        <div className="p-4 bg-zinc-800 rounded-full mb-4">
                            <UploadCloud size={32} />
                        </div>
                        <h3 className="text-lg font-semibold mb-2">Upload Image</h3>
                        <p className="text-sm opacity-70">Click or Drag & Drop</p>
                    </div>
                )}

                <canvas 
                    ref={canvasRef} 
                    className={`max-w-full max-h-full shadow-2xl rounded-sm ${!imageSrc ? 'hidden' : 'block'}`}
                />
            </div>

        </div>
    );
};