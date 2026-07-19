'use client';

import { Upload, FileVideo, X, Loader2 } from 'lucide-react';
import { useState, useRef } from 'react';

interface VideoUploaderProps {
  videoUrl?: string;
  videoStatus?: 'idle' | 'uploading' | 'processing' | 'ready';
  uploadProgress?: number;
  onUpload: (file: File) => void;
  onRemove: () => void;
}

export function VideoUploader({
  videoUrl,
  videoStatus = 'idle',
  uploadProgress = 0,
  onUpload,
  onRemove,
}: VideoUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('video/')) onUpload(file);
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) onUpload(file);
  }

  if (videoStatus === 'ready' && videoUrl) {
    return (
      <div className="relative rounded-lg overflow-hidden bg-black aspect-video">
        <video src={videoUrl} controls className="w-full h-full object-contain" />
        <button
          onClick={onRemove}
          className="absolute top-2 right-2 p-1 rounded-full bg-black/60 text-white hover:bg-black/80"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      className={`relative border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
        dragOver ? 'border-purple-500 bg-purple-50' : 'border-gray-300 hover:border-purple-400'
      }`}
    >
      <input ref={inputRef} type="file" accept="video/*" onChange={handleFile} className="hidden" />

      {videoStatus === 'uploading' || videoStatus === 'processing' ? (
        <div className="space-y-3">
          <Loader2 className="w-8 h-8 mx-auto animate-spin text-purple-600" />
          <p className="text-sm text-gray-600">
            {videoStatus === 'uploading' ? 'Mengupload...' : 'Memproses video...'}
          </p>
          {videoStatus === 'uploading' && (
            <div className="w-full bg-gray-200 rounded-full h-2 max-w-xs mx-auto">
              <div
                className="bg-purple-600 h-2 rounded-full transition-all"
                style={{ width: `${uploadProgress}%` }}
              />
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-2">
          <FileVideo className="w-8 h-8 mx-auto text-gray-400" />
          <p className="text-sm text-gray-600">
            <span className="text-purple-600 font-medium">Klik untuk upload</span> atau drag & drop video
          </p>
          <p className="text-xs text-gray-400">MP4, WebM, MOV — maks 2GB</p>
        </div>
      )}
    </div>
  );
}
