import AppRoutes from "./routes/AppRoutes";
import { CustomTooltipProvider } from "./components/ui/CustomTooltip";

export default function App() {
  return (
    <CustomTooltipProvider>
      <AppRoutes />
    </CustomTooltipProvider>
  );
}
