import { AnimatePresence, motion } from 'framer-motion';
import { AppStateProvider } from './app/AppState';
import { useHashRoute } from './app/useHashRoute';
import { getModule } from './data/modules';
import { Stage } from './components/Stage';
import { Background } from './components/Background';
import { HomeScreen } from './screens/HomeScreen';
import { ModuleScreen } from './screens/ModuleScreen';
import { TeacherScreen } from './screens/TeacherScreen';

function Router() {
  const route = useHashRoute();
  const module = route.name === 'module' ? getModule(route.moduleId) : undefined;
  const theme = module ? module.theme : route.name === 'teacher' ? 'kazakh' : 'home';
  const key = route.name === 'module' && module ? `${module.id}-${route.activity}` : route.name;

  return (
    <Stage background={<Background theme={theme} />}>
      <AnimatePresence mode="wait">
        <motion.div
          key={key}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.25 }}
        >
          {route.name === 'module' && module ? (
            <ModuleScreen module={module} activityIndex={route.activity} />
          ) : route.name === 'teacher' ? (
            <TeacherScreen />
          ) : (
            <HomeScreen />
          )}
        </motion.div>
      </AnimatePresence>
    </Stage>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <Router />
    </AppStateProvider>
  );
}
