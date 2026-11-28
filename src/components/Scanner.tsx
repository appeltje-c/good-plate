import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import Typography from '@mui/material/Typography';

/** Full-screen camera view that reports the first EAN/UPC barcode it sees. */
export function Scanner({ onDetect, onClose }: { onDetect: (barcode: string) => void; onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const onDetectRef = useRef(onDetect);
  onDetectRef.current = onDetect;
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let stop = () => {};
    (async () => {
      try {
        const [{ BrowserMultiFormatReader }, { BarcodeFormat, DecodeHintType }] = await Promise.all([import('@zxing/browser'), import('@zxing/library')]);
        const hints = new Map<unknown, unknown>([
          [DecodeHintType.POSSIBLE_FORMATS, [BarcodeFormat.EAN_13, BarcodeFormat.EAN_8, BarcodeFormat.UPC_A, BarcodeFormat.UPC_E]],
        ]);
        const reader = new BrowserMultiFormatReader(hints as never);
        const controls = await reader.decodeFromConstraints(
          { video: { facingMode: { ideal: 'environment' }, width: { ideal: 1280 } } },
          videoRef.current!,
          (result, _err, ctl) => {
            if (!result || cancelled) return;
            cancelled = true;
            ctl.stop();
            navigator.vibrate?.(60);
            onDetectRef.current(result.getText());
          },
        );
        stop = () => controls.stop();
        if (cancelled) stop();
      } catch (e) {
        const name = e instanceof DOMException ? e.name : '';
        setError(
          name === 'NotAllowedError'
            ? 'Camera access was denied. Allow the camera for this app, or type the barcode instead.'
            : 'No camera available here. Type the barcode instead.',
        );
      }
    })();
    return () => {
      cancelled = true;
      stop();
    };
  }, []);

  return (
    // keepMounted-free Dialog: the video element must exist before the effect starts the camera.
    <Dialog open fullScreen onClose={onClose} transitionDuration={0} slotProps={{ paper: { sx: { bgcolor: '#000' } } }}>
      <Box sx={{ position: 'fixed', inset: 0, display: 'grid', placeItems: 'center', bgcolor: '#000' }}>
        <Box component="video" ref={videoRef} playsInline muted sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
        {!error && (
          <Box sx={{ position: 'relative', width: 'min(78vw, 360px)', aspectRatio: '3 / 2', border: '3px solid #fff', borderRadius: 4, boxShadow: '0 0 0 100vmax rgb(0 0 0 / 0.45)' }} />
        )}
        <Typography sx={{ position: 'absolute', top: 'calc(env(safe-area-inset-top) + 28px)', left: 20, right: 20, textAlign: 'center', color: '#fff', fontWeight: 600, textShadow: '0 1px 4px #000' }}>
          {error ?? 'Point the camera at the barcode'}
        </Typography>
        <Button variant="contained" color="inherit" onClick={onClose} sx={{ position: 'absolute', bottom: 'calc(env(safe-area-inset-bottom) + 28px)', minWidth: 140, bgcolor: '#fff', color: '#111' }}>
          Cancel
        </Button>
      </Box>
    </Dialog>
  );
}
