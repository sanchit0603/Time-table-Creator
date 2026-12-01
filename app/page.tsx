import { AppProvider } from '@/lib/store';
import TimetableApp from '@/components/TimetableApp';

export default function Page() {
  return (
    <AppProvider>
      <TimetableApp />
    </AppProvider>
  );
}
