/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EQPreset, EqualizerSetting, VisualizerMode, VideoTransform } from "../types";
import { 
  Play, Pause, SkipForward, SkipBack, Shuffle, Repeat, 
  Volume2, VolumeX, FlameKindling, Radio, Music4, Zap, Activity,
  Tv, Maximize2, RotateCw, FlipHorizontal, RefreshCcw, MoveHorizontal, MoveVertical
} from "lucide-react";

interface ControlDeckProps {
  isPlaying: boolean;
  onPlayPause: () => void;
  onNext: () => void;
  onPrev: () => void;
  isShuffle: boolean;
  onToggleShuffle: () => void;
  isRepeat: boolean;
  onToggleRepeat: () => void;
  
  volume: number;
  onVolumeChange: (val: number) => void;
  isMuted: boolean;
  onToggleMute: () => void;

  eq: EqualizerSetting;
  onEQChange: (newEQ: EqualizerSetting) => void;
  
  metalizer: number;
  onMetalizerChange: (val: number) => void;

  playbackSpeed: number;
  onSpeedChange: (val: number) => void;

  visualizerMode: VisualizerMode;
  onVisualizerModeChange: (mode: VisualizerMode) => void;

  activePreset: EQPreset;
  onSelectPreset: (preset: EQPreset) => void;

  videoTransform: VideoTransform;
  onVideoTransformChange: (val: VideoTransform) => void;
  currentTrackIsVideo: boolean;
}

export default function ControlDeck({
  isPlaying,
  onPlayPause,
  onNext,
  onPrev,
  isShuffle,
  onToggleShuffle,
  isRepeat,
  onToggleRepeat,
  volume,
  onVolumeChange,
  isMuted,
  onToggleMute,
  eq,
  onEQChange,
  metalizer,
  onMetalizerChange,
  playbackSpeed,
  onSpeedChange,
  visualizerMode,
  onVisualizerModeChange,
  activePreset,
  onSelectPreset,
  videoTransform,
  onVideoTransformChange,
  currentTrackIsVideo,
}: ControlDeckProps) {

  // Equalizer single band handler
  const handleBandChange = (band: "bass" | "mid" | "treble", value: number) => {
    const updated = { ...eq, [band]: value };
    onEQChange(updated);
  };

  return (
    <div className="flex flex-col gap-5 text-slate-300" id="control-deck-deck">
      {/* Video Transformation Matrix Controls */}
      <div className="flex flex-col gap-3 bg-black/45 p-3.5 rounded-2xl border border-white/10 shadow-lg relative overflow-hidden group">
        {/* Glow accent */}
        <div className={`absolute -right-8 -top-8 w-16 h-16 rounded-full blur-xl transition-all duration-500 ${currentTrackIsVideo ? "bg-indigo-500/20" : "bg-white/5"}`} />
        
        <div className="flex items-center justify-between">
          <label className="text-xs font-mono tracking-widest text-slate-400 uppercase flex items-center gap-1.5 font-semibold">
            <Tv size={13} className={`${currentTrackIsVideo ? "text-indigo-400 animate-pulse" : "text-slate-500"}`} />
            Video Viewport Matrix
          </label>
          <div className="flex items-center gap-2">
            {!currentTrackIsVideo && (
              <span className="text-[9px] font-mono font-medium text-slate-500 uppercase tracking-widest bg-white/5 py-0.5 px-1.5 rounded border border-white/5">
                Standby
              </span>
            )}
            <button
              onClick={() => onVideoTransformChange({ zoom: 1.0, rotate: 0, flipH: false, flipV: false, translateX: 0, translateY: 0 })}
              className="text-[10px] flex items-center gap-1 font-mono tracking-wider text-slate-400 hover:text-white transition-colors cursor-pointer bg-white/5 hover:bg-white/10 px-2 py-0.5 rounded border border-white/5 font-semibold"
              title="Reset Viewport to Standard Defaults"
            >
              <RefreshCcw size={10} />
              Reset
            </button>
          </div>
        </div>

        {/* Zoom Seekbar Block */}
        <div className="flex flex-col gap-1 bg-black/25 px-2.5 py-2 rounded-xl border border-white/[0.03]">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
            <span className="flex items-center gap-1"><Maximize2 size={11} className="text-slate-400" /> Zoom Scale</span>
            <span className="text-white font-semibold">{(videoTransform.zoom * 100).toFixed(0)}%</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="0.5"
              max="3.0"
              step="0.05"
              value={videoTransform.zoom}
              onChange={(e) => onVideoTransformChange({ ...videoTransform, zoom: parseFloat(e.target.value) })}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
              title="Video Zoom Slider"
              id="video-zoom-slider"
            />
          </div>
        </div>

        {/* Rotate Seekbar Block */}
        <div className="flex flex-col gap-1 bg-black/25 px-2.5 py-2 rounded-xl border border-white/[0.03]">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 font-medium">
            <span className="flex items-center gap-1"><RotateCw size={11} className="text-slate-400" /> Rotate Orientation</span>
            <span className="text-white font-semibold">{videoTransform.rotate}°</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="-180"
              max="180"
              step="5"
              value={videoTransform.rotate}
              onChange={(e) => onVideoTransformChange({ ...videoTransform, rotate: parseInt(e.target.value) })}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
              title="Video Orientation angle slider"
              id="video-rotate-slider"
            />
          </div>
        </div>

        {/* X Position Offset Block */}
        <div className="flex flex-col gap-1 bg-black/25 px-2.5 py-2 rounded-xl border border-white/[0.03]">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 font-medium">
            <span className="flex items-center gap-1"><MoveHorizontal size={11} className="text-slate-400" /> Position X Offset</span>
            <span className="text-white font-semibold">{videoTransform.translateX ?? 0}px</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="-200"
              max="200"
              step="2"
              value={videoTransform.translateX ?? 0}
              onChange={(e) => onVideoTransformChange({ ...videoTransform, translateX: parseInt(e.target.value) })}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
              title="Video horizontal translation slider"
              id="video-tx-slider"
            />
          </div>
        </div>

        {/* Y Position Offset Block */}
        <div className="flex flex-col gap-1 bg-black/25 px-2.5 py-2 rounded-xl border border-white/[0.03]">
          <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 font-medium">
            <span className="flex items-center gap-1"><MoveVertical size={11} className="text-slate-400" /> Position Y Offset</span>
            <span className="text-white font-semibold">{videoTransform.translateY ?? 0}px</span>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="range"
              min="-200"
              max="200"
              step="2"
              value={videoTransform.translateY ?? 0}
              onChange={(e) => onVideoTransformChange({ ...videoTransform, translateY: parseInt(e.target.value) })}
              className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
              title="Video vertical translation slider"
              id="video-ty-slider"
            />
          </div>
        </div>

        {/* Flip Option Buttons Block */}
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => onVideoTransformChange({ ...videoTransform, flipH: !videoTransform.flipH })}
            className={`py-1.5 px-2 rounded-xl border text-[11px] font-medium font-mono flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              videoTransform.flipH
                ? "bg-indigo-500/15 text-indigo-300 border-indigo-500/30 font-bold"
                : "bg-black/35 hover:bg-black/50 text-slate-400 border-white/5"
            }`}
            id="video-flip-horizontal"
            title="Mirror horizontally"
          >
            <FlipHorizontal size={12} />
            Flip Horiz
          </button>
          
          <button
            onClick={() => onVideoTransformChange({ ...videoTransform, flipV: !videoTransform.flipV })}
            className={`py-1.5 px-2 rounded-xl border text-[11px] font-medium font-mono flex items-center justify-center gap-1.5 cursor-pointer transition-all ${
              videoTransform.flipV
                ? "bg-indigo-500/15 text-indigo-300 border-indigo-500/30 font-bold"
                : "bg-black/35 hover:bg-black/50 text-slate-400 border-white/5"
            }`}
            id="video-flip-vertical"
            title="Mirror vertically"
          >
            <div className="rotate-90 inline-block">
              <FlipHorizontal size={12} />
            </div>
            Flip Vert
          </button>
        </div>
      </div>

      {/* Visualizer Selector */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-mono tracking-widest text-slate-400 uppercase flex items-center gap-1.5">
          <Activity size={12} className="text-slate-400" />
          Spectral Style
        </label>
        <div className="grid grid-cols-5 gap-1 bg-black/40 p-1.5 rounded-xl border border-white/5">
          {(["liquid", "bars", "spectrum", "circular", "wave"] as VisualizerMode[]).map((mode) => (
            <button
              key={mode}
              onClick={() => onVisualizerModeChange(mode)}
              id={`viz-${mode}`}
              className={`py-1 text-xs font-medium rounded-lg capitalize transition-all duration-200 ${
                visualizerMode === mode 
                  ? "bg-white/12 text-white font-semibold border-b border-white/20 shadow-sm"
                  : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Main Playback Controls Rows */}
      <div className="flex items-center justify-between bg-black/20 p-2.5 rounded-xl border border-white/5">
        {/* Shuffle Button */}
        <button
          onClick={onToggleShuffle}
          id="btn-shuffle"
          className={`p-2 rounded-lg transition-transform hover:scale-105 ${
            isShuffle ? "text-white bg-white/10" : "text-slate-400 hover:text-slate-200"
          }`}
          title="Shuffle Playlist"
        >
          <Shuffle size={16} />
        </button>

        {/* Previous */}
        <button 
          onClick={onPrev} 
          id="btn-prev"
          className="p-2 text-slate-400 hover:text-white transition-all hover:scale-110 active:scale-95"
        >
          <SkipBack size={18} />
        </button>

        {/* Master Play / Pause */}
        <button
          onClick={onPlayPause}
          id="btn-play-pause"
          className="w-12 h-12 rounded-full bg-gradient-to-b from-slate-100 to-slate-200 hover:from-white hover:to-slate-100 text-black flex items-center justify-center cursor-pointer shadow-lg hover:scale-105 active:scale-95 transition-all"
        >
          {isPlaying ? <Pause size={20} fill="black" /> : <Play size={20} fill="black" className="ml-1" />}
        </button>

        {/* Next */}
        <button 
          onClick={onNext} 
          id="btn-next"
          className="p-2 text-slate-400 hover:text-white transition-all hover:scale-110 active:scale-95"
        >
          <SkipForward size={18} />
        </button>

        {/* Repeat */}
        <button
          onClick={onToggleRepeat}
          id="btn-repeat"
          className={`p-2 rounded-lg transition-transform hover:scale-105 ${
            isRepeat ? "text-white bg-white/10" : "text-slate-400 hover:text-slate-200"
          }`}
          title="Repeat Track"
        >
          <Repeat size={16} />
        </button>
      </div>

      {/* Master Volume Slider */}
      <div className="flex items-center gap-3 bg-black/10 p-2 rounded-xl">
        <button onClick={onToggleMute} id="btn-mute" className="text-slate-400 hover:text-white transition-colors">
          {isMuted || volume === 0 ? <VolumeX size={15} /> : <Volume2 size={15} />}
        </button>
        <input
          type="range"
          min="0"
          max="100"
          value={isMuted ? 0 : volume * 100}
          onChange={(e) => onVolumeChange(parseFloat(e.target.value) / 100)}
          id="volume-slider"
          className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
        />
        <span className="text-[10px] font-mono text-slate-400 w-6 text-right">
          {Math.round((isMuted ? 0 : volume) * 100)}%
        </span>
      </div>

      {/* Acoustic Equalizer Section */}
      <div className="flex flex-col gap-2.5">
        <div className="flex items-center justify-between">
          <label className="text-xs font-mono tracking-widest text-slate-400 uppercase flex items-center gap-1.5">
            <Radio size={12} className="text-slate-400" />
            Acoustic Equalizer
          </label>
          <span className="text-[10px] uppercase font-mono text-slate-400 bg-white/5 py-0.5 px-2 rounded-full border border-white/5">
            {activePreset}
          </span>
        </div>

        {/* Equalizer Profile Presets Selector */}
        <div className="grid grid-cols-4 gap-1 p-1 bg-black/30 rounded-lg border border-white/5 text-[11px]">
          {(["flat", "bass", "vocals", "electronic"] as EQPreset[]).map((preset) => (
            <button
              key={preset}
              onClick={() => onSelectPreset(preset)}
              id={`preset-${preset}`}
              className={`py-1 rounded capitalize transition-all ${
                activePreset === preset 
                  ? "bg-white/10 text-white font-medium" 
                  : "text-slate-500 hover:text-slate-300"
              }`}
            >
              {preset}
            </button>
          ))}
        </div>

        {/* 3-Band Slider Sliders */}
        <div className="grid grid-cols-3 gap-3 bg-black/25 p-3 rounded-xl border border-white/5">
          {/* Bass Band */}
          <div className="flex flex-col items-center gap-1.5">
            <input
              type="range"
              min="-12"
              max="12"
              step="1"
              value={eq.bass}
              onChange={(e) => handleBandChange("bass", parseInt(e.target.value))}
              id="slider-eq-bass"
              className="vertical-slider h-20 -my-1 w-1 bg-slate-800 rounded-lg appearance-none cursor-row-resize"
              style={{ writingMode: "bt-lr", WebkitAppearance: "slider-vertical" } as any}
            />
            <span className="text-[10px] font-mono text-slate-400">Bass</span>
            <span className="text-[10px] font-mono font-medium text-slate-300">{eq.bass > 0 ? `+${eq.bass}` : eq.bass}dB</span>
          </div>

          {/* Mid Band */}
          <div className="flex flex-col items-center gap-1.5">
            <input
              type="range"
              min="-12"
              max="12"
              step="1"
              value={eq.mid}
              onChange={(e) => handleBandChange("mid", parseInt(e.target.value))}
              id="slider-eq-mid"
              className="vertical-slider h-20 -my-1 w-1 bg-slate-800 rounded-lg appearance-none cursor-row-resize"
              style={{ writingMode: "bt-lr", WebkitAppearance: "slider-vertical" } as any}
            />
            <span className="text-[10px] font-mono text-slate-400">Mid</span>
            <span className="text-[10px] font-mono font-medium text-slate-300">{eq.mid > 0 ? `+${eq.mid}` : eq.mid}dB</span>
          </div>

          {/* Treble Band */}
          <div className="flex flex-col items-center gap-1.5">
            <input
              type="range"
              min="-12"
              max="12"
              step="1"
              value={eq.treble}
              onChange={(e) => handleBandChange("treble", parseInt(e.target.value))}
              id="slider-eq-treble"
              className="vertical-slider h-20 -my-1 w-1 bg-slate-800 rounded-lg appearance-none cursor-row-resize"
              style={{ writingMode: "bt-lr", WebkitAppearance: "slider-vertical" } as any}
            />
            <span className="text-[10px] font-mono text-slate-400">Treb</span>
            <span className="text-[10px] font-mono font-medium text-slate-300">{eq.treble > 0 ? `+${eq.treble}` : eq.treble}dB</span>
          </div>
        </div>
      </div>

      {/* Custom Reverb / Metalizer Level effect slider */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-xs">
          <label className="font-mono tracking-widest text-slate-400 uppercase flex items-center gap-1.5">
            <Zap size={12} className="text-slate-400" />
            Liquid Metal Comb-Filter
          </label>
          <span className="text-[10px] font-mono text-slate-300">{Math.round(metalizer * 100)}%</span>
        </div>
        <div className="flex items-center gap-3 bg-black/20 px-3 py-2.5 rounded-xl border border-white/5">
          <FlameKindling size={14} className={`${metalizer > 0 ? "text-slate-200 animate-pulse" : "text-slate-600"}`} />
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={metalizer}
            onChange={(e) => onMetalizerChange(parseFloat(e.target.value))}
            id="metalizer-slider"
            className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer"
          />
        </div>
      </div>

      {/* Speed Dial Controllers */}
      <div className="flex flex-col gap-2">
        <label className="text-xs font-mono tracking-widest text-slate-400 uppercase flex items-center gap-1.5">
          <Music4 size={12} className="text-slate-400" />
          Tempo Speed (Slow-Reverb / Nightcore)
        </label>
        <div className="grid grid-cols-4 gap-1 bg-black/40 p-1 rounded-xl border border-white/5 text-[10px]">
          {[0.5, 1.0, 1.3, 1.7].map((speed) => (
            <button
              key={speed}
              onClick={() => onSpeedChange(speed)}
              id={`speed-${speed}`}
              className={`py-1.5 rounded-lg font-mono transition-all ${
                playbackSpeed === speed 
                  ? "bg-white/10 text-white font-semibold" 
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              {speed === 1.0 ? "Normal" : `${speed}x`}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
