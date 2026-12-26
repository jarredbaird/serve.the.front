import AppShell from "./components/AppShell";
import { DataProvider } from "./contexts/DataContext";
import Routes from "./routes/Routes";

const InTheBeginning = () => {
  return (
    <AppShell>
      <DataProvider>
        <Routes />
      </DataProvider>
    </AppShell>
  );
};

export default InTheBeginning;
