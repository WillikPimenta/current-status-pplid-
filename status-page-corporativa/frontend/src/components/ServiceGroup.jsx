import ServiceItem from "./ServiceItem";


export default function ServiceGroup({ groupName, services }) {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-950">{groupName}</h2>
          <p className="text-sm text-slate-500">
            {services.length} servico{services.length === 1 ? "" : "s"} monitorado
            {services.length === 1 ? "" : "s"}
          </p>
        </div>
      </div>
      <div className="grid gap-4">
        {services.map((service) => (
          <ServiceItem key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
