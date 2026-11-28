import { useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import Stack from '@mui/material/Stack';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import CloseIcon from '@mui/icons-material/Close';
import EditIcon from '@mui/icons-material/Edit';
import RedeemIcon from '@mui/icons-material/Redeem';
import StarIcon from '@mui/icons-material/Star';
import StarBorderIcon from '@mui/icons-material/StarBorder';
import { useStore } from '../store/useStore';
import { CRAVINGS, MEALS, type Product } from '../types';
import { PHONE_WIDTH } from '../theme';
import { GradeBadge } from './GradeBadge';
import { ProductImage } from './ProductImage';
import { RuleChecks } from './RuleChecks';
import { CRAVING_ICONS, MEAL_ICONS } from './icons';

const GRADE_SOURCE = { label: 'Nutri-Score on the pack', estimated: 'Estimated from the label', manual: 'Rated by you' } as const;

export function ProductSheet({ id, onClose, onEdit }: { id: string | null; onClose: () => void; onEdit: (p: Product) => void }) {
  const product = useStore((s) => s.products.find((p) => p.id === id));
  const preferredMeal = useStore((s) => s.filters.meal);
  const logProduct = useStore((s) => s.logProduct);
  const toggleFavorite = useStore((s) => s.toggleFavorite);
  const deleteProduct = useStore((s) => s.deleteProduct);
  const setTab = useStore((s) => s.setTab);
  const [confirming, setConfirming] = useState(false);

  const n = product?.nutrition;
  const rows: [string, number | null, string][] = n
    ? [
        ['Energy', n.kcal, 'kcal'],
        ['Fat', n.fat, 'g'],
        ['of which saturated', n.satFat, 'g'],
        ['Carbohydrates', n.carbs, 'g'],
        ['of which sugars', n.sugar, 'g'],
        ['Fibre', n.fiber, 'g'],
        ['Protein', n.protein, 'g'],
        ['Salt', n.salt, 'g'],
      ]
    : [];

  return (
    <Drawer
      anchor="bottom"
      open={Boolean(product)}
      onClose={onClose}
      slotProps={{ paper: { sx: { maxWidth: PHONE_WIDTH, mx: 'auto', maxHeight: '92dvh', borderRadius: '20px 20px 0 0' } } }}
    >
      {product && n && (
        <Box sx={{ p: 2, pb: 'calc(env(safe-area-inset-bottom) + 24px)', overflowY: 'auto' }}>
          <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 1 }}>
            <IconButton onClick={onClose} aria-label="Close"><CloseIcon /></IconButton>
            <Box>
              <IconButton onClick={() => toggleFavorite(product.id)} aria-label="Favourite" color={product.favorite ? 'secondary' : 'default'}>
                {product.favorite ? <StarIcon /> : <StarBorderIcon />}
              </IconButton>
              <IconButton onClick={() => onEdit(product)} aria-label="Edit"><EditIcon /></IconButton>
            </Box>
          </Stack>

          <Stack direction="row" spacing={2}>
            <Box sx={{ width: 120, height: 120, flex: 'none', borderRadius: 2, overflow: 'hidden', border: 1, borderColor: 'divider' }}>
              <ProductImage src={product.image} alt={product.name} />
            </Box>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="h2">{product.name}</Typography>
              <Typography variant="body2" color="text.secondary">{[product.brand, product.quantity].filter(Boolean).join(' · ')}</Typography>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mt: 1 }}>
                <GradeBadge grade={product.grade} size={36} />
                <Typography variant="caption" color="text.secondary">{GRADE_SOURCE[product.gradeSource]}</Typography>
              </Stack>
            </Box>
          </Stack>

          <Stack direction="row" spacing={1} sx={{ my: 2, flexWrap: 'wrap', rowGap: 1 }}>
            {product.treat && <Chip color="warning" icon={<RedeemIcon />} label="Treat: weekly reward only" />}
            {product.cravings.map((c) => {
              const Icon = CRAVING_ICONS[c];
              return <Chip key={c} icon={<Icon />} label={`${CRAVINGS.find((x) => x.id === c)!.label} craving`} />;
            })}
          </Stack>

          <RuleChecks nutrition={n} />

          <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mt: 2.5 }}>Eat this for</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1 }}>
            {MEALS.map((m) => {
              const Icon = MEAL_ICONS[m.id];
              const suggested = preferredMeal ? preferredMeal === m.id : product.meals.includes(m.id);
              return (
                <Button
                  key={m.id}
                  variant={suggested ? 'contained' : 'outlined'}
                  startIcon={<Icon />}
                  onClick={() => {
                    logProduct(product.id, m.id);
                    onClose();
                    setTab('today');
                  }}
                >
                  {m.label}
                </Button>
              );
            })}
          </Box>

          {product.notes && <Typography sx={{ mt: 2, p: 1.5, borderRadius: 2, bgcolor: 'action.hover' }}>{product.notes}</Typography>}

          <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mt: 2.5 }}>Per 100 g</Typography>
          <Table size="small">
            <TableBody>
              {rows.map(([label, value, unit]) => (
                <TableRow key={label}>
                  <TableCell sx={{ pl: label.startsWith('of which') ? 3 : 0, color: label.startsWith('of which') ? 'text.secondary' : undefined }}>{label}</TableCell>
                  <TableCell align="right" sx={{ pr: 0, fontWeight: 600 }}>{value == null ? '–' : `${value} ${unit}`}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {product.barcode && <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>Barcode {product.barcode}</Typography>}

          <Button fullWidth color="error" sx={{ mt: 3 }} onClick={() => setConfirming(true)}>Remove from library</Button>

          <Dialog open={confirming} onClose={() => setConfirming(false)}>
            <DialogTitle>Remove this product?</DialogTitle>
            <DialogContent>
              <Typography>{product.name} will be removed from your library and from your logged meals.</Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={() => setConfirming(false)}>Keep</Button>
              <Button
                color="error"
                onClick={() => {
                  setConfirming(false);
                  onClose();
                  deleteProduct(product.id);
                }}
              >
                Remove
              </Button>
            </DialogActions>
          </Dialog>
        </Box>
      )}
    </Drawer>
  );
}
