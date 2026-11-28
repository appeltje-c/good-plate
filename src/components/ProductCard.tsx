import Box from '@mui/material/Box';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import StarIcon from '@mui/icons-material/Star';
import type { Product } from '../types';
import { checkRules } from '../lib/rules';
import { GradeBadge } from './GradeBadge';
import { ProductImage } from './ProductImage';
import { LEVEL_COLOR } from './RuleChecks';
import { CRAVING_ICONS } from './icons';

/** One product as a full-width row: photo, name, grade and the three rule values. */
export function ProductCard({ product, onOpen }: { product: Product; onOpen: () => void }) {
  const n = product.nutrition;
  const [sat, protein, sugar] = checkRules(n);
  return (
    <Card>
      <CardActionArea onClick={onOpen} sx={{ display: 'flex', alignItems: 'stretch', justifyContent: 'flex-start' }}>
        <Box sx={{ width: 96, minHeight: 96, flex: 'none', bgcolor: '#fff', p: 0.5 }}>
          <ProductImage src={product.image} alt={product.name} />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0, p: 1.25 }}>
          <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography sx={{ fontWeight: 700, lineHeight: 1.25, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                {product.name}
              </Typography>
              <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', color: 'text.secondary' }}>
                <Typography variant="caption" noWrap>{product.brand}</Typography>
                {product.favorite && <StarIcon sx={{ fontSize: 14, color: 'secondary.main' }} />}
                {product.cravings.map((c) => {
                  const Icon = CRAVING_ICONS[c];
                  return <Icon key={c} sx={{ fontSize: 14 }} />;
                })}
              </Stack>
            </Box>
            <GradeBadge grade={product.grade} />
          </Stack>
          <Stack direction="row" spacing={0.5} sx={{ mt: 1, flexWrap: 'wrap', rowGap: 0.5 }}>
            <Chip size="small" variant="outlined" color={LEVEL_COLOR[protein.level]} label={`${n.protein} g protein`} />
            <Chip size="small" variant="outlined" color={LEVEL_COLOR[sugar.level]} label={`${n.sugar} g sugar`} />
            <Chip size="small" variant="outlined" color={LEVEL_COLOR[sat.level]} label={`${n.satFat} g sat. fat`} />
          </Stack>
        </Box>
      </CardActionArea>
    </Card>
  );
}
