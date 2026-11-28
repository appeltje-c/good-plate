import { useMemo } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Card from '@mui/material/Card';
import Divider from '@mui/material/Divider';
import IconButton from '@mui/material/IconButton';
import LinearProgress from '@mui/material/LinearProgress';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import AddIcon from '@mui/icons-material/Add';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import RedeemIcon from '@mui/icons-material/Redeem';
import { useStore } from '../store/useStore';
import { MEALS, type Meal } from '../types';
import { dateKey, weekdayLetter } from '../lib/dates';
import { rewardState } from '../lib/reward';
import { ProductImage } from '../components/ProductImage';
import { GradeBadge } from '../components/GradeBadge';
import { MEAL_ICONS } from '../components/icons';

export function TodayScreen({ onOpen }: { onOpen: (id: string) => void }) {
  const products = useStore((s) => s.products);
  const log = useStore((s) => s.log);
  const removeLog = useStore((s) => s.removeLog);
  const setFilters = useStore((s) => s.setFilters);
  const setTab = useStore((s) => s.setTab);

  const today = dateKey();
  const reward = useMemo(() => rewardState(log, products, today), [log, products, today]);
  const byId = useMemo(() => new Map(products.map((p) => [p.id, p])), [products]);
  const todays = log.filter((e) => e.date === today);

  function choose(meal: Meal, treats = false) {
    setFilters({ meal, treats, query: '' });
    setTab('library');
  }

  return (
    <Stack spacing={2}>
      <Typography variant="h1">{new Date().toLocaleDateString('en', { weekday: 'long', day: 'numeric', month: 'long' })}</Typography>

      <Card sx={{ p: 2, ...(reward.unlocked && { borderColor: 'success.main', borderWidth: 2 }) }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
          {reward.unlocked && <RedeemIcon color="success" />}
          <Typography variant="h2">{reward.unlocked ? 'Treat earned' : `${reward.goodDays} of ${reward.needed} good days`}</Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>
          {reward.unlocked ? 'A full week of good food. Pick something from the treat shelf.' : `${reward.needed - reward.goodDays} more to earn a treat.`}
        </Typography>
        <LinearProgress variant="determinate" color="success" value={Math.min(100, (reward.goodDays / reward.needed) * 100)} sx={{ height: 8, borderRadius: 4, mb: 2 }} />
        <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0.75 }}>
          {reward.week.map((d) => (
            <Stack key={d.date} spacing={0.5} sx={{ alignItems: 'center' }}>
              <Box
                sx={{
                  width: '100%', maxWidth: 40, aspectRatio: '1', borderRadius: '50%', display: 'grid', placeItems: 'center',
                  bgcolor: d.status === 'good' ? 'success.main' : d.status === 'treat' ? 'warning.main' : 'action.hover',
                  color: d.status === 'empty' ? 'text.disabled' : '#fff',
                  outline: d.date === today ? 2 : 0, outlineStyle: 'solid', outlineColor: 'text.primary', outlineOffset: 2,
                }}
              >
                {d.status === 'good' ? <CheckIcon fontSize="small" /> : d.status === 'treat' ? <RedeemIcon fontSize="small" /> : null}
              </Box>
              <Typography variant="caption" color={d.date === today ? 'text.primary' : 'text.secondary'} sx={{ fontWeight: d.date === today ? 700 : 400 }}>
                {weekdayLetter(d.date)}
              </Typography>
            </Stack>
          ))}
        </Box>
        {reward.unlocked && <Button variant="contained" color="success" fullWidth sx={{ mt: 2 }} onClick={() => choose('snack', true)}>Open the treat shelf</Button>}
      </Card>

      {MEALS.map((m) => {
        const Icon = MEAL_ICONS[m.id];
        const entries = todays.filter((e) => e.meal === m.id);
        return (
          <Card key={m.id} sx={{ p: 1.5 }}>
            <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
              <Icon color="primary" />
              <Typography variant="h3" sx={{ flex: 1 }}>{m.label}</Typography>
              <Button size="small" startIcon={<AddIcon />} onClick={() => choose(m.id)} sx={{ minHeight: 36 }}>Choose</Button>
            </Stack>
            {entries.length === 0 && <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>Nothing chosen yet.</Typography>}
            {entries.map((e) => {
              const p = byId.get(e.productId);
              if (!p) return null;
              return (
                <Box key={e.id}>
                  <Divider sx={{ my: 1 }} />
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'center' }}>
                    <ButtonBase onClick={() => onOpen(p.id)} sx={{ flex: 1, minWidth: 0, justifyContent: 'flex-start', textAlign: 'left', gap: 1.25, borderRadius: 2 }}>
                      <Box sx={{ width: 48, height: 48, flex: 'none', borderRadius: 1.5, overflow: 'hidden' }}>
                        <ProductImage src={p.image} alt={p.name} />
                      </Box>
                      <Box sx={{ flex: 1, minWidth: 0 }}>
                        <Typography noWrap sx={{ fontWeight: 600 }}>{p.name}</Typography>
                        <Typography variant="caption" color="text.secondary" noWrap sx={{ display: 'block' }}>
                          {p.treat ? 'Treat' : `${p.nutrition.protein} g protein · ${p.nutrition.sugar} g sugar per 100 g`}
                        </Typography>
                      </Box>
                      <GradeBadge grade={p.grade} />
                    </ButtonBase>
                    <IconButton size="small" onClick={() => removeLog(e.id)} aria-label={`Remove ${p.name}`}><CloseIcon fontSize="small" /></IconButton>
                  </Stack>
                </Box>
              );
            })}
          </Card>
        );
      })}
    </Stack>
  );
}
