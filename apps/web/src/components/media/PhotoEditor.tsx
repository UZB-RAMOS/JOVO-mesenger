import { Check, Crop, Pencil, RotateCcw, RotateCw, Undo2, X } from 'lucide-react';
import { useCallback, useEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { canvasToBlob, COMPRESSED_JPEG_QUALITY, COMPRESSED_MAX_EDGE, loadBitmap, replaceExtension, type SendQuality } from '../../media';

type Tool = 'none' | 'crop' | 'draw';
type Rect = { x: number; y: number; w: number; h: number };

const PEN_COLORS = ['#ff3b30', '#ffcc00', '#34c759', '#ffffff', '#1c1c1e'];

/**
 * Photo editor (M37). The Telegram FAQ calls its own one "a state of the art
 * photo editor" but never documents its tools, so this is JOVO's own set:
 * rotate, crop and freehand drawing, plus the quality choice the FAQ does
 * describe ("the original photo with no compression at all").
 *
 * Everything happens on a canvas; the result is a new File, so the upload path
 * and the server's magic-byte check stay unchanged.
 */
export function PhotoEditor({
  file,
  onDone,
  onSkipEdits,
  onCancel,
}: {
  file: File;
  onDone: (result: { file: File; quality: SendQuality }) => void;
  /** Attach the file untouched. */
  onSkipEdits: () => void;
  /** Do not attach this file at all. */
  onCancel: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const historyRef = useRef<HTMLCanvasElement[]>([]);
  const drawingRef = useRef(false);
  const cropStartRef = useRef<{ x: number; y: number } | null>(null);
  const [tool, setTool] = useState<Tool>('none');
  const [color, setColor] = useState(PEN_COLORS[0]!);
  const [crop, setCrop] = useState<Rect | null>(null);
  const [quality, setQuality] = useState<SendQuality>('compressed');
  const [ready, setReady] = useState(false);
  // Canvas pixel size and history depth live in state: the render must not read
  // a ref (react-hooks/refs), and both change as tools are applied.
  const [size, setSize] = useState({ width: 0, height: 0 });
  const [historyDepth, setHistoryDepth] = useState(0);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  const snapshot = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const copy = document.createElement('canvas');
    copy.width = canvas.width;
    copy.height = canvas.height;
    copy.getContext('2d')?.drawImage(canvas, 0, 0);
    historyRef.current = [...historyRef.current, copy].slice(-12);
    setHistoryDepth(historyRef.current.length);
  }, []);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      try {
        const bitmap = await loadBitmap(file);
        if (cancelled) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        canvas.width = bitmap.width;
        canvas.height = bitmap.height;
        canvas.getContext('2d')?.drawImage(bitmap as CanvasImageSource, 0, 0);
        setSize({ width: canvas.width, height: canvas.height });
        setReady(true);
      } catch {
        setError('Rasm ochilmadi — tahrirsiz yuborishingiz mumkin');
      }
    }
    void load();
    return () => { cancelled = true; };
  }, [file]);

  function rotate(direction: 1 | -1) {
    const canvas = canvasRef.current;
    if (!canvas) return;
    snapshot();
    const rotated = document.createElement('canvas');
    rotated.width = canvas.height;
    rotated.height = canvas.width;
    const context = rotated.getContext('2d');
    if (!context) return;
    context.translate(rotated.width / 2, rotated.height / 2);
    context.rotate((direction * Math.PI) / 2);
    context.drawImage(canvas, -canvas.width / 2, -canvas.height / 2);
    canvas.width = rotated.width;
    canvas.height = rotated.height;
    canvas.getContext('2d')?.drawImage(rotated, 0, 0);
    setSize({ width: canvas.width, height: canvas.height });
    setCrop(null);
  }

  function undo() {
    const previous = historyRef.current.pop();
    const canvas = canvasRef.current;
    if (!previous || !canvas) return;
    canvas.width = previous.width;
    canvas.height = previous.height;
    const context = canvas.getContext('2d');
    context?.clearRect(0, 0, canvas.width, canvas.height);
    context?.drawImage(previous, 0, 0);
    setSize({ width: canvas.width, height: canvas.height });
    setHistoryDepth(historyRef.current.length);
    setCrop(null);
  }

  /** Pointer position in canvas pixels (the canvas is displayed scaled down). */
  function canvasPoint(event: ReactPointerEvent<HTMLCanvasElement>) {
    const canvas = event.currentTarget;
    const box = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - box.left) / box.width) * canvas.width,
      y: ((event.clientY - box.top) / box.height) * canvas.height,
    };
  }

  function onPointerDown(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (tool === 'none' || !ready) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    const point = canvasPoint(event);
    if (tool === 'crop') { cropStartRef.current = point; setCrop({ x: point.x, y: point.y, w: 0, h: 0 }); return; }
    snapshot();
    drawingRef.current = true;
    const context = canvasRef.current?.getContext('2d');
    if (!context) return;
    context.strokeStyle = color;
    context.lineWidth = Math.max(3, canvasRef.current!.width / 160);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.beginPath();
    context.moveTo(point.x, point.y);
  }

  function onPointerMove(event: ReactPointerEvent<HTMLCanvasElement>) {
    if (tool === 'crop' && cropStartRef.current) {
      const point = canvasPoint(event);
      const start = cropStartRef.current;
      setCrop({
        x: Math.min(start.x, point.x),
        y: Math.min(start.y, point.y),
        w: Math.abs(point.x - start.x),
        h: Math.abs(point.y - start.y),
      });
      return;
    }
    if (!drawingRef.current) return;
    const point = canvasPoint(event);
    const context = canvasRef.current?.getContext('2d');
    context?.lineTo(point.x, point.y);
    context?.stroke();
  }

  function onPointerUp() {
    drawingRef.current = false;
    cropStartRef.current = null;
  }

  function applyCrop() {
    const canvas = canvasRef.current;
    if (!canvas || !crop || crop.w < 12 || crop.h < 12) return;
    snapshot();
    const cropped = document.createElement('canvas');
    cropped.width = Math.round(crop.w);
    cropped.height = Math.round(crop.h);
    cropped.getContext('2d')?.drawImage(canvas, Math.round(crop.x), Math.round(crop.y), cropped.width, cropped.height, 0, 0, cropped.width, cropped.height);
    canvas.width = cropped.width;
    canvas.height = cropped.height;
    canvas.getContext('2d')?.drawImage(cropped, 0, 0);
    setSize({ width: canvas.width, height: canvas.height });
    setCrop(null);
    setTool('none');
  }

  async function save() {
    const canvas = canvasRef.current;
    if (!canvas) { onCancel(); return; }
    setBusy(true);
    try {
      let output = canvas;
      if (quality === 'compressed') {
        const scale = Math.min(1, COMPRESSED_MAX_EDGE / Math.max(canvas.width, canvas.height));
        if (scale < 1) {
          const scaled = document.createElement('canvas');
          scaled.width = Math.round(canvas.width * scale);
          scaled.height = Math.round(canvas.height * scale);
          scaled.getContext('2d')?.drawImage(canvas, 0, 0, scaled.width, scaled.height);
          output = scaled;
        }
      }
      // PNG keeps a drawing's edges crisp when the user asked for originals.
      const type = quality === 'original' ? 'image/png' : 'image/jpeg';
      const blob = await canvasToBlob(output, type, quality === 'original' ? undefined : COMPRESSED_JPEG_QUALITY);
      if (!blob) { setError('Rasm saqlanmadi'); return; }
      const name = replaceExtension(file.name, quality === 'original' ? 'png' : 'jpg');
      onDone({ file: new File([blob], name, { type }), quality });
    } finally {
      setBusy(false);
    }
  }

  return <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Rasm tahrirchisi">
    <div className="photo-editor">
      <header>
        <strong>Rasmni tahrirlash</strong>
        <button type="button" onClick={onCancel} aria-label="Yopish"><X size={20}/></button>
      </header>
      {error && <p className="editor-error" role="alert">{error}</p>}
      <div className="editor-stage">
        <canvas
          ref={canvasRef}
          className={`editor-canvas tool-${tool}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        />
        {crop && crop.w > 4 && crop.h > 4 && size.width > 0 && <div
          className="editor-crop-box"
          style={{
            left: `${(crop.x / size.width) * 100}%`,
            top: `${(crop.y / size.height) * 100}%`,
            width: `${(crop.w / size.width) * 100}%`,
            height: `${(crop.h / size.height) * 100}%`,
          }}
        />}
      </div>
      <div className="editor-tools" role="toolbar" aria-label="Tahrirlash asboblari">
        <button type="button" className={tool === 'crop' ? 'active' : ''} onClick={() => setTool(tool === 'crop' ? 'none' : 'crop')} aria-label="Qirqish"><Crop size={18}/></button>
        <button type="button" className={tool === 'draw' ? 'active' : ''} onClick={() => setTool(tool === 'draw' ? 'none' : 'draw')} aria-label="Chizish"><Pencil size={18}/></button>
        <button type="button" onClick={() => rotate(-1)} aria-label="Chapga burish"><RotateCcw size={18}/></button>
        <button type="button" onClick={() => rotate(1)} aria-label="O‘ngga burish"><RotateCw size={18}/></button>
        <button type="button" onClick={undo} disabled={historyDepth === 0} aria-label="Qaytarish"><Undo2 size={18}/></button>
        {tool === 'draw' && <span className="editor-colors">
          {PEN_COLORS.map((value) => <button
            key={value}
            type="button"
            className={color === value ? 'active' : ''}
            style={{ background: value }}
            onClick={() => setColor(value)}
            aria-label={`Rang ${value}`}
          />)}
        </span>}
        {tool === 'crop' && <button type="button" className="editor-apply" onClick={applyCrop} disabled={!crop || crop.w < 12}>Qirqishni qo‘llash</button>}
      </div>
      <div className="editor-quality">
        <label>
          <input type="radio" name="quality" checked={quality === 'compressed'} onChange={() => setQuality('compressed')}/>
          Siqilgan (tezroq, {COMPRESSED_MAX_EDGE}px gacha)
        </label>
        <label>
          <input type="radio" name="quality" checked={quality === 'original'} onChange={() => setQuality('original')}/>
          Asl sifat (siqilmaydi)
        </label>
      </div>
      <footer>
        <button type="button" className="ghost" onClick={onSkipEdits}>Tahrirsiz qo‘shish</button>
        <button type="button" className="primary" onClick={() => void save()} disabled={!ready || busy}><Check size={16}/>Tayyor</button>
      </footer>
    </div>
  </div>;
}
