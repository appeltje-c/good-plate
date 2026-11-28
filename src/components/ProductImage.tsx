import { useState } from 'react';
import Box from '@mui/material/Box';
import type { SxProps, Theme } from '@mui/material/styles';
import RestaurantIcon from '@mui/icons-material/Restaurant';

/** Product photo with a neutral fallback when there is none or it fails to load (e.g. offline). */
export function ProductImage({ src, alt, sx }: { src?: string; alt: string; sx?: SxProps<Theme> }) {
  const [failed, setFailed] = useState(false);
  const base = { width: '100%', height: '100%', display: 'block', bgcolor: '#fff' } as const;
  if (!src || failed) {
    return (
      <Box aria-label={alt} sx={[{ ...base, display: 'grid', placeItems: 'center', bgcolor: 'action.hover', color: 'text.disabled' }, ...(Array.isArray(sx) ? sx : [sx])]}>
        <RestaurantIcon />
      </Box>
    );
  }
  return <Box component="img" src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} sx={[{ ...base, objectFit: 'contain' }, ...(Array.isArray(sx) ? sx : [sx])]} />;
}
