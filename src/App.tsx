import { useEffect, useState } from 'react';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
import TodayIcon from '@mui/icons-material/Today';
import { useStore, type Tab } from './store/useStore';
import { LibraryScreen } from './screens/LibraryScreen';
import { TodayScreen } from './screens/TodayScreen';
import { AddScreen } from './screens/AddScreen';
import { ProductSheet } from './components/ProductSheet';
import { ProductForm, type Draft } from './components/ProductForm';
import { PHONE_WIDTH } from './theme';

export function App() {
  const tab = useStore((s) => s.tab);
  const setTab = useStore((s) => s.setTab);
  const [hydrated, setHydrated] = useState(useStore.persist.hasHydrated());
  const [openId, setOpenId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);

  useEffect(() => {
    // Hydration from IndexedDB is async and may finish before this effect subscribes.
    if (useStore.persist.hasHydrated()) setHydrated(true);
    return useStore.persist.onFinishHydration(() => setHydrated(true));
  }, []);

  if (!hydrated) return null;

  return (
    <Box sx={{ maxWidth: PHONE_WIDTH, mx: 'auto', minHeight: '100dvh', bgcolor: 'background.default', position: 'relative' }}>
      <Box
        component="main"
        sx={{ px: 2, pt: 'calc(env(safe-area-inset-top) + 16px)', pb: 'calc(env(safe-area-inset-bottom) + 88px)' }}
      >
        {tab === 'library' && <LibraryScreen onOpen={setOpenId} />}
        {tab === 'today' && <TodayScreen onOpen={setOpenId} />}
        {tab === 'add' && <AddScreen onDraft={setDraft} onOpen={setOpenId} />}
      </Box>

      <Paper
        elevation={8}
        square
        sx={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: PHONE_WIDTH, zIndex: 'appBar', pb: 'env(safe-area-inset-bottom)' }}
      >
        <BottomNavigation showLabels value={tab} onChange={(_, value: Tab) => setTab(value)}>
          <BottomNavigationAction value="library" label="Library" icon={<ShoppingBasketIcon />} />
          <BottomNavigationAction value="today" label="Today" icon={<TodayIcon />} />
          <BottomNavigationAction value="add" label="Add" icon={<AddCircleIcon />} />
        </BottomNavigation>
      </Paper>

      <ProductSheet
        id={openId}
        onClose={() => setOpenId(null)}
        onEdit={(product) => {
          setOpenId(null);
          setDraft(product);
        }}
      />
      {draft && (
        <ProductForm
          initial={draft}
          onCancel={() => setDraft(null)}
          onSaved={(id) => {
            setDraft(null);
            setTab('library');
            setOpenId(id);
          }}
        />
      )}
    </Box>
  );
}
