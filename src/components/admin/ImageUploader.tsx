import React, { useState, useCallback, useRef } from 'react';
import Cropper, { Area } from 'react-easy-crop';
import { uploadToGitHub } from '../../lib/github';

interface ImageUploaderProps {
  onUploadComplete: (url: string) => void;
  currentImage?: string;
  label?: string;
  aspect?: number;
}

export function ImageUploader({
  onUploadComplete,
  currentImage,
  label = 'Image',
  aspect = 4 / 3,
}: ImageUploaderProps) {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const onCropComplete = useCallback((_: Area, croppedPixels: Area) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFileName(file.name.replace(/\s+/g, '-').toLowerCase());
    const reader = new FileReader();
    reader.onload = () => setImageSrc(reader.result as string);
    reader.readAsDataURL(file);
  };

  const createCroppedImage = async (): Promise<Blob> => {
    const image = new Image();
    image.src = imageSrc!;
    await new Promise((resolve) => {
      image.onload = resolve;
    });

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d')!;
    canvas.width = croppedAreaPixels!.width;
    canvas.height = croppedAreaPixels!.height;

    ctx.drawImage(
      image,
      croppedAreaPixels!.x,
      croppedAreaPixels!.y,
      croppedAreaPixels!.width,
      croppedAreaPixels!.height,
      0,
      0,
      croppedAreaPixels!.width,
      croppedAreaPixels!.height
    );

    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob!), 'image/jpeg', 0.9);
    });
  };

  const handleUpload = async () => {
    if (!croppedAreaPixels || !imageSrc) return;
    setIsUploading(true);
    setError('');
    try {
      const blob = await createCroppedImage();
      const timestamp = Date.now();
      const finalName = `${timestamp}-${fileName}`;
      const url = await uploadToGitHub(blob, finalName);
      onUploadComplete(url);
      setImageSrc(null);
      setCroppedAreaPixels(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setIsUploading(false);
    }
  };

  const handleCancel = () => {
    setImageSrc(null);
    setCroppedAreaPixels(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold text-neutral-600">{label}</label>

      {currentImage && !imageSrc && (
        <div className="relative rounded-lg overflow-hidden border border-neutral-200 max-w-xs">
          <img src={currentImage} alt="Current" className="w-full" />
        </div>
      )}

      {!imageSrc && (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="block w-full text-sm text-neutral-500 file:mr-4 file:py-2 file:px-4 file:rounded file:border-0 file:bg-black file:text-white file:cursor-pointer hover:file:bg-black/90"
          />
        </div>
      )}

      {imageSrc && (
        <div className="space-y-3">
          <div className="relative w-full h-64 bg-neutral-100 rounded-lg overflow-hidden">
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={aspect}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={onCropComplete}
            />
          </div>
          <div className="flex items-center gap-4">
            <label className="text-sm text-neutral-500">Zoom</label>
            <input
              type="range"
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              className="flex-1"
            />
          </div>
          <div className="flex gap-3">
            <button
              onClick={handleUpload}
              disabled={isUploading}
              className="px-4 py-2 bg-black text-white rounded hover:bg-black/90 disabled:opacity-50"
            >
              {isUploading ? 'Uploading...' : 'Upload'}
            </button>
            <button
              onClick={handleCancel}
              className="px-4 py-2 bg-white text-black border border-neutral-300 rounded hover:bg-neutral-50"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </div>
  );
}
