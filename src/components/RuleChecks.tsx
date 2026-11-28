import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import type { Nutrition } from '../types';
import { checkRules, type Level } from '../lib/rules';

export const LEVEL_COLOR: Record<Level, 'success' | 'warning' | 'error'> = { good: 'success', ok: 'warning', bad: 'error' };

/** The three ground rules, each shown as passed, borderline or failed. */
export function RuleChecks({ nutrition }: { nutrition: Nutrition }) {
  return (
    <Stack spacing={1}>
      {checkRules(nutrition).map((r) => (
        <Alert key={r.key} severity={LEVEL_COLOR[r.level]} sx={{ py: 0, alignItems: 'center' }}>
          <b>{r.label}</b> · {r.detail}
        </Alert>
      ))}
    </Stack>
  );
}
