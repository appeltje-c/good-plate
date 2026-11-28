import { useState } from 'react';
import Alert from '@mui/material/Alert';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import QrCodeScannerIcon from '@mui/icons-material/QrCodeScanner';
import { useStore } from '../store/useStore';
import { lookupBarcode } from '../lib/off';
import { Scanner } from '../components/Scanner';
import type { Draft } from '../components/ProductForm';

export function AddScreen({ onDraft, onOpen }: { onDraft: (draft: Draft) => void; onOpen: (id: string) => void }) {
  const products = useStore((s) => s.products);
  const [scanning, setScanning] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [typed, setTyped] = useState('');

  async function handleBarcode(raw: string) {
    const barcode = raw.replace(/\D/g, '');
    setScanning(false);
    if (!barcode) return;
    const existing = products.find((p) => p.barcode === barcode);
    if (existing) return onOpen(existing.id);

    setBusy(true);
    setMessage(null);
    try {
      const found = await lookupBarcode(barcode);
      if (!found) {
        setMessage(`Barcode ${barcode} is not in the database. Fill in the label yourself.`);
        onDraft({ barcode });
      } else {
        // Only trust a Nutri-Score that is actually known; otherwise the form estimates one.
        onDraft({ ...found, gradeSource: found.grade ? 'label' : undefined });
      }
    } catch {
      setMessage('Could not look that barcode up. Check your connection, or fill in the label yourself.');
      onDraft({ barcode });
    } finally {
      setBusy(false);
    }
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h1">Add a product</Typography>
      <Typography color="text.secondary">Scan the barcode in the store. The label values, the Nutri-Score and a photo are filled in for you.</Typography>

      <Button variant="contained" size="large" startIcon={<QrCodeScannerIcon />} loading={busy} onClick={() => setScanning(true)} sx={{ minHeight: 64, fontSize: '1.1rem' }}>
        Scan barcode
      </Button>

      <Divider>or</Divider>

      <Stack
        component="form"
        direction="row"
        spacing={1}
        onSubmit={(e) => {
          e.preventDefault();
          handleBarcode(typed);
        }}
      >
        <TextField label="Type the barcode" value={typed} onChange={(e) => setTyped(e.target.value)} slotProps={{ htmlInput: { inputMode: 'numeric' } }} />
        <Button type="submit" variant="outlined" disabled={busy || typed.trim().length < 8} sx={{ flex: 'none' }}>Look up</Button>
      </Stack>

      <Button onClick={() => onDraft({})}>Add without a barcode</Button>

      {message && <Alert severity="warning">{message}</Alert>}
      {scanning && <Scanner onDetect={handleBarcode} onClose={() => setScanning(false)} />}
    </Stack>
  );
}
