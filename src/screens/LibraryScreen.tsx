import { useMemo } from 'react';
import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Typography from '@mui/material/Typography';
import SearchIcon from '@mui/icons-material/Search';
import StarIcon from '@mui/icons-material/Star';
import { useStore, type SortKey } from '../store/useStore';
import { CRAVINGS, GRADES, MEALS, type Grade, type Product } from '../types';
import { ProductCard } from '../components/ProductCard';
import { CRAVING_ICONS, MEAL_ICONS } from '../components/icons';

const SORTS: { id: SortKey; label: string }[] = [
  { id: 'grade', label: 'Best rating' },
  { id: 'protein', label: 'Most protein' },
  { id: 'sugar', label: 'Least sugar' },
  { id: 'name', label: 'Name' },
];

const comparators: Record<SortKey, (a: Product, b: Product) => number> = {
  grade: (a, b) => a.grade.localeCompare(b.grade) || b.nutrition.protein - a.nutrition.protein,
  protein: (a, b) => b.nutrition.protein - a.nutrition.protein,
  sugar: (a, b) => a.nutrition.sugar - b.nutrition.sugar,
  name: (a, b) => a.name.localeCompare(b.name),
};

/** A horizontally scrolling row that bleeds to the screen edges. */
const scrollRow = { mx: -2, px: 2, overflowX: 'auto', scrollbarWidth: 'none', '&::-webkit-scrollbar': { display: 'none' } } as const;

export function LibraryScreen({ onOpen }: { onOpen: (id: string) => void }) {
  const products = useStore((s) => s.products);
  const filters = useStore((s) => s.filters);
  const setFilters = useStore((s) => s.setFilters);
  const resetFilters = useStore((s) => s.resetFilters);

  const visible = useMemo(() => {
    const words = filters.query.toLowerCase().split(/\s+/).filter(Boolean);
    return products
      .filter((p) => p.treat === filters.treats)
      .filter((p) => !filters.meal || p.meals.includes(filters.meal))
      .filter((p) => filters.cravings.every((c) => p.cravings.includes(c)))
      .filter((p) => !filters.maxGrade || p.grade <= filters.maxGrade)
      .filter((p) => !filters.favoritesOnly || p.favorite)
      .filter((p) => {
        const haystack = `${p.name} ${p.brand} ${p.notes ?? ''}`.toLowerCase();
        return words.every((w) => haystack.includes(w));
      })
      .sort((a, b) => Number(b.favorite) - Number(a.favorite) || comparators[filters.sort](a, b));
  }, [products, filters]);

  const filtered = Boolean(filters.query || filters.meal || filters.cravings.length || filters.maxGrade || filters.favoritesOnly);

  return (
    <Stack spacing={1.5}>
      <ToggleButtonGroup exclusive fullWidth size="small" color="primary" value={filters.treats} onChange={(_, v) => v !== null && setFilters({ treats: v })}>
        <ToggleButton value={false}>Everyday</ToggleButton>
        <ToggleButton value={true}>Treats</ToggleButton>
      </ToggleButtonGroup>

      <TextField
        type="search"
        placeholder="Search products"
        value={filters.query}
        onChange={(e) => setFilters({ query: e.target.value })}
        slotProps={{ input: { startAdornment: <InputAdornment position="start"><SearchIcon /></InputAdornment> } }}
      />

      <Stack direction="row" spacing={1} sx={scrollRow}>
        {MEALS.map((m) => {
          const Icon = MEAL_ICONS[m.id];
          const on = filters.meal === m.id;
          return <Chip key={m.id} icon={<Icon />} label={m.label} color={on ? 'primary' : 'default'} variant={on ? 'filled' : 'outlined'} onClick={() => setFilters({ meal: on ? null : m.id })} />;
        })}
      </Stack>
      <Stack direction="row" spacing={1} sx={scrollRow}>
        {CRAVINGS.map((c) => {
          const Icon = CRAVING_ICONS[c.id];
          const on = filters.cravings.includes(c.id);
          return (
            <Chip
              key={c.id}
              icon={<Icon />}
              label={c.label}
              color={on ? 'primary' : 'default'}
              variant={on ? 'filled' : 'outlined'}
              onClick={() => setFilters({ cravings: on ? filters.cravings.filter((x) => x !== c.id) : [...filters.cravings, c.id] })}
            />
          );
        })}
        <Chip
          icon={<StarIcon />}
          label="Favourites"
          color={filters.favoritesOnly ? 'primary' : 'default'}
          variant={filters.favoritesOnly ? 'filled' : 'outlined'}
          onClick={() => setFilters({ favoritesOnly: !filters.favoritesOnly })}
        />
      </Stack>

      <Stack direction="row" spacing={1}>
        <TextField select label="Rating" value={filters.maxGrade ?? ''} onChange={(e) => setFilters({ maxGrade: (e.target.value || null) as Grade | null })} slotProps={{ select: { displayEmpty: true }, inputLabel: { shrink: true } }}>
          <MenuItem value="">Any</MenuItem>
          {GRADES.slice(0, 4).map((g) => (
            <MenuItem key={g} value={g}>{g === 'A' ? 'A only' : `${g} or better`}</MenuItem>
          ))}
        </TextField>
        <TextField select label="Sort" value={filters.sort} onChange={(e) => setFilters({ sort: e.target.value as SortKey })}>
          {SORTS.map((s) => (
            <MenuItem key={s.id} value={s.id}>{s.label}</MenuItem>
          ))}
        </TextField>
      </Stack>

      {filters.treats && <Alert severity="warning" icon={false}>Less healthy. One of these is the reward after a week of good food.</Alert>}

      <Typography variant="caption" color="text.secondary">{visible.length} {visible.length === 1 ? 'product' : 'products'}</Typography>

      {visible.length === 0 ? (
        <Box sx={{ textAlign: 'center', py: 6 }}>
          <Typography color="text.secondary" sx={{ mb: 2 }}>
            {filtered ? 'Nothing matches these filters.' : filters.treats ? 'No treats yet. Scan one to add it.' : 'No products yet. Scan one to add it.'}
          </Typography>
          {filtered && <Button variant="outlined" onClick={resetFilters}>Clear filters</Button>}
        </Box>
      ) : (
        <Stack spacing={1}>
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={() => onOpen(p.id)} />
          ))}
        </Stack>
      )}
    </Stack>
  );
}
