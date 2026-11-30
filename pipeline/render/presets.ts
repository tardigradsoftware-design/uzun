/** Render presets. Quality is never silently reduced: a preset that can't run is reported, not degraded. */
export type RenderPreset = {
  name: string; width: number; height: number; fps: number; crf: number; codec: 'h264' | 'h265' | 'prores';
  x264Preset: 'veryslow' | 'slower' | 'slow' | 'medium' | 'fast' | 'veryfast';
  audioBitrate: `${number}k`; scale?: number; jpegQuality: number; description: string;
};

export const PRESETS: Record<string, RenderPreset> = {
  '1080p30': { name: '1080p30', width: 1920, height: 1080, fps: 30, crf: 18, codec: 'h264', x264Preset: 'slow', audioBitrate: '320k', jpegQuality: 95, description: 'YouTube/landscape master' },
  '1080p25': { name: '1080p25', width: 1920, height: 1080, fps: 25, crf: 16, codec: 'h264', x264Preset: 'slow', audioBitrate: '320k', jpegQuality: 95, description: 'PAL broadcast cadence' },
  '1080p24': { name: '1080p24', width: 1920, height: 1080, fps: 24, crf: 16, codec: 'h264', x264Preset: 'slow', audioBitrate: '320k', jpegQuality: 95, description: 'Cinematic cadence' },
  '1080p60': { name: '1080p60', width: 1920, height: 1080, fps: 60, crf: 18, codec: 'h264', x264Preset: 'slow', audioBitrate: '320k', jpegQuality: 95, description: 'Smooth motion (2× render cost)' },
  'vertical30': { name: 'vertical30', width: 1080, height: 1920, fps: 30, crf: 16, codec: 'h264', x264Preset: 'slow', audioBitrate: '320k', jpegQuality: 95, description: 'Shorts / Reels / TikTok' },
  'vertical60': { name: 'vertical60', width: 1080, height: 1920, fps: 60, crf: 16, codec: 'h264', x264Preset: 'slow', audioBitrate: '320k', jpegQuality: 95, description: 'Vertical, smooth' },
  '4k30': { name: '4k30', width: 3840, height: 2160, fps: 30, crf: 18, codec: 'h264', x264Preset: 'medium', audioBitrate: '320k', jpegQuality: 92, description: 'UHD master: renders the 1080p layout at scale 2 (crisp vectors/text)', scale: 2 },
  'draft': { name: 'draft', width: 1920, height: 1080, fps: 30, crf: 34, codec: 'h264', x264Preset: 'veryfast', audioBitrate: '96k', jpegQuality: 60, description: 'Taslak: en düşük kalite, hızlı önizleme (960×540)', scale: 0.5 },
};
