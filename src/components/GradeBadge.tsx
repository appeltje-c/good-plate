import Box from '@mui/material/Box';
import type { Grade } from '../types';
import { GRADE_COLORS } from '../theme';

export function GradeBadge({ grade, size = 28 }: { grade: Grade; size?: number }) {
  const { bg, fg } = GRADE_COLORS[grade];
  return (
    <Box
      component="span"
      aria-label={`Rating ${grade}`}
      sx={{
        display: 'inline-grid', placeItems: 'center', flex: 'none',
        width: size, height: size, borderRadius: `${Math.round(size * 0.3)}px`,
        bgcolor: bg, color: fg, fontWeight: 800, fontSize: size * 0.55, lineHeight: 1,
      }}
    >
      {grade}
    </Box>
  );
}
