import { useEffect, useRef, useState, type DragEvent } from 'react';
import './Portrait.css';

const KEY = 'dz-portrait';

// Your real photo: public/portrait.png first, then src/assets/portrait.(png|jpg|jpeg|webp)
const PUBLIC_PORTRAIT = `${import.meta.env.BASE_URL}portrait.png`;
const bundled = import.meta.glob('../assets/portrait.{png,jpg,jpeg,webp}', {
  eager: true,
  import: 'default',
}) as Record<string, string>;
const ASSET_PORTRAIT: string | null = Object.values(bundled)[0] ?? null;

function readStored(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function Silhouette() {
  return (
    <svg className="ph-sil" viewBox="0 0 400 520" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      <ellipse cx="200" cy="168" rx="80" ry="96" />
      <path d="M168 250 h64 v44 h-64z" />
      <path d="M28 520 C 36 392, 110 318, 200 318 C 290 318, 364 392, 372 520 Z" />
    </svg>
  );
}

/**
 * Cover portrait.
 * - Shows a browser preview if you uploaded one (kept only in this browser).
 * - Otherwise shows your photo file from src/assets or public.
 * - Otherwise shows the placeholder.
 * "Change photo" is always visible, and "Use my file" clears a preview.
 */
export function Portrait() {
  const [preview, setPreview] = useState<string | null>(readStored);
  const [fileSrc, setFileSrc] = useState<string | null>(null);
  const fileOk = fileSrc !== null;
  const [drag, setDrag] = useState(false);
  const [note, setNote] = useState('');
  const input = useRef<HTMLInputElement>(null);

  // Try public/portrait.png first; fall back to src/assets if it's missing.
  useEffect(() => {
    const img = new Image();
    img.onload = () => setFileSrc(PUBLIC_PORTRAIT);
    img.onerror = () => setFileSrc(ASSET_PORTRAIT);
    img.src = PUBLIC_PORTRAIT;
  }, []);

  const src = preview ?? fileSrc;

  const take = (file?: File | null) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setNote('That file is not an image. Choose a PNG or JPG.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const data = String(reader.result);
      setPreview(data);
      try {
        localStorage.setItem(KEY, data);
        setNote('');
      } catch {
        setNote('Too large to keep in the browser; it will disappear on reload.');
      }
    };
    reader.readAsDataURL(file);
  };

  const clearPreview = () => {
    try {
      localStorage.removeItem(KEY);
    } catch {
      /* nothing stored */
    }
    setPreview(null);
    setNote('');
  };

  const openPicker = () => input.current?.click();

  const dropProps = {
    onDragOver: (e: DragEvent) => {
      e.preventDefault();
      setDrag(true);
    },
    onDragLeave: () => setDrag(false),
    onDrop: (e: DragEvent) => {
      e.preventDefault();
      setDrag(false);
      take(e.dataTransfer.files?.[0]);
    },
  };

  const fileInput = (
    <input
      ref={input}
      type="file"
      accept="image/png,image/jpeg,image/webp"
      hidden
      onChange={(e) => {
        take(e.target.files?.[0]);
        e.target.value = '';
      }}
    />
  );

  if (src) {
    return (
      <figure className={`portrait has-img${drag ? ' drag' : ''}`} {...dropProps}>
        <img src={src} alt="Portrait of Dujanah Zayn" />
        <div className="pt-actions">
          {/* <button type="button" onClick={openPicker}>Change photo</button> */}
          {/* {preview && (
            <button type="button" onClick={clearPreview}>
              {fileOk ? 'Use my file' : 'Remove'}
            </button>
          )} */}
        </div>
        {note && <figcaption className="ph-note">{note}</figcaption>}
        {fileInput}
      </figure>
    );
  }

  return (
    <figure className="portrait">
      <button type="button" className={`ph${drag ? ' drag' : ''}`} data-cursor="Upload" onClick={openPicker} {...dropProps}>
        <Silhouette />
        <span className="ph-copy">
          <span className="ph-t">Your portrait here</span>
          <span className="ph-s kicker">Drop a PNG or click to upload</span>
          <span className="ph-h">A cut-out PNG with a transparent background lets you stand in front of the masthead.</span>
        </span>
      </button>
      {note && <figcaption className="ph-note">{note}</figcaption>}
      {fileInput}
    </figure>
  );
}