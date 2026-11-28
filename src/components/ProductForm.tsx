import { useState, type FormEvent } from 'react';
import Alert from '@mui/material/Alert';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import FormControlLabel from '@mui/material/FormControlLabel';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Switch from '@mui/material/Switch';
import TextField from '@mui/material/TextField';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import { newId, useStore } from '../store/useStore';
import { CRAVINGS, GRADES, MEALS, type Craving, type Grade, type GradeSource, type Meal, type Nutrition, type Product } from '../types';
import { estimateGrade, verdict } from '../lib/rules';
import { fileToDataUrl } from '../lib/image';
import { PHONE_WIDTH } from '../theme';
import { GradeBadge } from './GradeBadge';
import { ProductImage } from './ProductImage';
import { RuleChecks } from './RuleChecks';
import { CRAVING_ICONS, MEAL_ICONS } from './icons';

/** A product being added or edited; anything may still be missing. */
export type Draft = Partial<Omit<Product, 'nutrition'>> & { nutrition?: Partial<Nutrition> };

const FIELDS: { key: keyof Nutrition; label: string; unit: string; optional?: boolean }[] = [
  { key: 'kcal', label: 'Energy', unit: 'kcal' },
  { key: 'fat', label: 'Fat', unit: 'g' },
  { key: 'satFat', label: 'Saturated fat', unit: 'g' },
  { key: 'carbs', label: 'Carbohydrates', unit: 'g' },
  { key: 'sugar', label: 'Sugars', unit: 'g' },
  { key: 'fiber', label: 'Fibre', unit: 'g', optional: true },
  { key: 'protein', label: 'Protein', unit: 'g' },
  { key: 'salt', label: 'Salt', unit: 'g' },
];

const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item]);
const parse = (v: string) => (v.trim() === '' ? null : Number(v.replace(',', '.')));

function Section({ title }: { title: string }) {
  return <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mt: 3, mb: 1 }}>{title}</Typography>;
}

export function ProductForm({ initial, onCancel, onSaved }: { initial: Draft; onCancel: () => void; onSaved: (id: string) => void }) {
  const saveProduct = useStore((s) => s.saveProduct);
  const [name, setName] = useState(initial.name ?? '');
  const [brand, setBrand] = useState(initial.brand ?? '');
  const [quantity, setQuantity] = useState(initial.quantity ?? '');
  const [image, setImage] = useState(initial.image);
  const [values, setValues] = useState<Record<keyof Nutrition, string>>(
    () => Object.fromEntries(FIELDS.map((f) => [f.key, initial.nutrition?.[f.key]?.toString() ?? ''])) as Record<keyof Nutrition, string>,
  );
  const [meals, setMeals] = useState<Meal[]>(initial.meals ?? []);
  const [cravings, setCravings] = useState<Craving[]>(initial.cravings ?? []);
  const [notes, setNotes] = useState(initial.notes ?? '');
  // null = follow the automatic value (pack label, else our estimate / the rule verdict).
  const [manualGrade, setManualGrade] = useState<Grade | null>(initial.gradeSource === 'manual' ? initial.grade! : null);
  const [treatChoice, setTreatChoice] = useState<boolean | null>(initial.treat ?? null);
  const [error, setError] = useState<string | null>(null);

  const parsed = Object.fromEntries(FIELDS.map((f) => [f.key, parse(values[f.key])])) as Record<keyof Nutrition, number | null>;
  const complete = FIELDS.every((f) => f.optional || (parsed[f.key] != null && Number.isFinite(parsed[f.key]) && parsed[f.key]! >= 0));
  const nutrition = complete ? ({ ...parsed, fiber: Number.isFinite(parsed.fiber) ? parsed.fiber : null } as Nutrition) : null;

  const labelGrade = initial.gradeSource === 'label' ? initial.grade : undefined;
  const autoGrade = labelGrade ?? (nutrition ? estimateGrade(nutrition) : undefined);
  const grade = manualGrade ?? autoGrade;
  const gradeSource: GradeSource = manualGrade ? 'manual' : labelGrade ? 'label' : 'estimated';
  const suggestedTreat = nutrition ? verdict(nutrition) === 'treat' : false;
  const treat = treatChoice ?? suggestedTreat;

  async function onPhoto(file: File | undefined) {
    if (!file) return;
    try {
      setImage(await fileToDataUrl(file));
    } catch {
      setError('Could not read that photo. Try another one.');
    }
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!name.trim()) return setError('Give the product a name.');
    if (!nutrition || !grade) return setError('Fill in the nutritional values from the label (per 100 g).');
    if (meals.length === 0) return setError('Pick at least one meal this product fits.');
    const id = initial.id ?? newId();
    saveProduct({
      id,
      barcode: initial.barcode,
      name: name.trim(),
      brand: brand.trim(),
      quantity: quantity.trim() || undefined,
      image,
      nutrition,
      grade,
      gradeSource,
      meals,
      cravings,
      treat,
      favorite: initial.favorite ?? false,
      notes: notes.trim() || undefined,
      createdAt: initial.createdAt ?? Date.now(),
    });
    onSaved(id);
  }

  return (
    <Dialog open fullScreen onClose={onCancel} slotProps={{ paper: { sx: { maxWidth: PHONE_WIDTH, mx: 'auto' } } }}>
      <Box component="form" onSubmit={submit} noValidate>
        <AppBar position="sticky" color="default" elevation={0} sx={{ pt: 'env(safe-area-inset-top)', borderBottom: 1, borderColor: 'divider' }}>
          <Toolbar>
            <IconButton edge="start" onClick={onCancel} aria-label="Cancel"><CloseIcon /></IconButton>
            <Typography variant="h3" sx={{ flex: 1, ml: 1 }}>{initial.id ? 'Edit product' : 'New product'}</Typography>
            <Button type="submit" variant="contained" size="small">Save</Button>
          </Toolbar>
        </AppBar>

        <Box sx={{ p: 2, pb: 'calc(env(safe-area-inset-bottom) + 32px)' }}>
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center', mb: 2 }}>
            <Box sx={{ width: 96, height: 96, flex: 'none', borderRadius: 2, overflow: 'hidden', border: 1, borderColor: 'divider' }}>
              <ProductImage src={image} alt="Product photo" />
            </Box>
            <Button component="label" variant="outlined" startIcon={<PhotoCameraIcon />}>
              {image ? 'Retake photo' : 'Take photo'}
              <input type="file" accept="image/*" capture="environment" hidden onChange={(e) => onPhoto(e.target.files?.[0])} />
            </Button>
          </Stack>

          <Stack spacing={1.5}>
            <TextField label="Name" value={name} onChange={(e) => setName(e.target.value)} />
            <Stack direction="row" spacing={1.5}>
              <TextField label="Brand" value={brand} onChange={(e) => setBrand(e.target.value)} />
              <TextField label="Size" value={quantity} onChange={(e) => setQuantity(e.target.value)} sx={{ maxWidth: 130 }} />
            </Stack>
          </Stack>
          {initial.barcode && <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>Barcode {initial.barcode}</Typography>}

          <Section title="Label values per 100 g" />
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1.5, mb: 2 }}>
            {FIELDS.map((f) => (
              <TextField
                key={f.key}
                label={`${f.label} (${f.unit})`}
                value={values[f.key]}
                placeholder={f.optional ? 'optional' : undefined}
                onChange={(e) => setValues({ ...values, [f.key]: e.target.value })}
                slotProps={{ htmlInput: { inputMode: 'decimal' } }}
              />
            ))}
          </Box>
          {nutrition && <RuleChecks nutrition={nutrition} />}

          <Section title="Rating" />
          <Stack direction="row" spacing={1.5}>
            {GRADES.map((g) => (
              <ButtonBase
                key={g}
                onClick={() => setManualGrade(g)}
                aria-pressed={grade === g}
                sx={{ p: 0.5, borderRadius: 2, opacity: grade === g ? 1 : 0.35, outline: grade === g ? 3 : 0, outlineStyle: 'solid', outlineColor: 'text.primary' }}
              >
                <GradeBadge grade={g} size={40} />
              </ButtonBase>
            ))}
          </Stack>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
            {manualGrade ? 'Set by you. ' : labelGrade ? 'Nutri-Score from the pack. ' : autoGrade ? 'No Nutri-Score found: estimated from the label values. ' : 'Fill in the label values to get an estimate. '}
            {manualGrade && <Link component="button" type="button" onClick={() => setManualGrade(null)}>Back to automatic</Link>}
          </Typography>

          <Section title="Fits which meal?" />
          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
            {MEALS.map((m) => {
              const Icon = MEAL_ICONS[m.id];
              const on = meals.includes(m.id);
              return <Chip key={m.id} icon={<Icon />} label={m.label} color={on ? 'primary' : 'default'} variant={on ? 'filled' : 'outlined'} onClick={() => setMeals(toggle(meals, m.id))} />;
            })}
          </Stack>

          <Section title="Satisfies which craving?" />
          <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
            {CRAVINGS.map((c) => {
              const Icon = CRAVING_ICONS[c.id];
              const on = cravings.includes(c.id);
              return <Chip key={c.id} icon={<Icon />} label={c.label} color={on ? 'primary' : 'default'} variant={on ? 'filled' : 'outlined'} onClick={() => setCravings(toggle(cravings, c.id))} />;
            })}
          </Stack>

          <FormControlLabel
            sx={{ mt: 3, mb: 2, alignItems: 'flex-start' }}
            control={<Switch checked={treat} onChange={(e) => setTreatChoice(e.target.checked)} color="warning" />}
            label={
              <Box>
                <Typography sx={{ fontWeight: 700 }}>Treat</Typography>
                <Typography variant="body2" color="text.secondary">
                  {suggestedTreat ? 'Breaks a ground rule: belongs on the treat shelf.' : 'Less healthy, weekly reward only.'}
                </Typography>
              </Box>
            }
          />

          <TextField label="Notes" multiline minRows={2} value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="What to combine it with, where it is in the store" />

          {error && <Alert severity="error" sx={{ mt: 2 }}>{error}</Alert>}
          <Button type="submit" variant="contained" size="large" fullWidth sx={{ mt: 3 }}>Save to library</Button>
        </Box>
      </Box>
    </Dialog>
  );
}
