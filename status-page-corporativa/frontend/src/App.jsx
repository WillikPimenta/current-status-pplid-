import { useEffect, useMemo, useState } from "react";

import { getStatusData } from "./api/statusApi";
import ErrorBanner from "./components/ErrorBanner";
import Footer from "./components/Footer";
import Header from "./components/Header";
import HistoryTimeline from "./components/HistoryTimeline";
import IncidentList from "./components/IncidentList";
import LoadingState from "./components/LoadingState";
import MaintenanceList from "./components/MaintenanceList";
import OverallStatus from "./components/OverallStatus";
import ServiceGroup from "./components/ServiceGroup";
import SummaryCards from "./components/SummaryCards";
import { groupServicesByCategory } from "./utils/statusUtils";


export default function App() {
  const [statusData, setStatusData] = useState({
    services: [],
    incidents: [],
    maintenances: [],
    isUsingMockData: false,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      const data = await getStatusData();
      setStatusData(data);
      setIsLoading(false);
    }

    loadData();
  }, []);

  const groupedServices = useMemo(
    () => groupServicesByCategory(statusData.services),
    [statusData.services],
  );

  const lastUpdated = useMemo(() => {
    const dates = [
      ...statusData.services.map((service) => service.last_check),
      ...statusData.incidents.map((incident) => incident.updated_at),
      ...statusData.maintenances.map((maintenance) => maintenance.updated_at || maintenance.end),
    ]
      .filter(Boolean)
      .map((date) => new Date(date));

    if (dates.length === 0) {
      return new Date();
    }

    return new Date(Math.max(...dates));
  }, [statusData]);

  if (isLoading) {
    return <LoadingState />;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Header lastUpdated={lastUpdated} />
        <ErrorBanner show={statusData.isUsingMockData} />

        <div className="space-y-8">
          <OverallStatus services={statusData.services} />
          <SummaryCards services={statusData.services} />

          <div className="space-y-8">
            {Object.entries(groupedServices).map(([groupName, services]) => (
              <ServiceGroup
                key={groupName}
                groupName={groupName}
                services={services}
              />
            ))}
          </div>

          <IncidentList incidents={statusData.incidents} />
          <MaintenanceList maintenances={statusData.maintenances} />
          <HistoryTimeline
            incidents={statusData.incidents}
            maintenances={statusData.maintenances}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
}
