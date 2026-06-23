import { Plane, Ship, Truck, FileCheck } from "lucide-react";

const services = [
  {
    icon: Plane,
    title: "Air Freight",
    desc: "Fast & reliable air cargo from Nigeria to destinations worldwide. Priority handling for urgent shipments.",
  },
  {
    icon: Ship,
    title: "Sea Freight",
    desc: "Cost-effective ocean freight for bulk cargo. FCL and LCL options available for all routes.",
  },
  {
    icon: Truck,
    title: "Door-to-Door",
    desc: "Complete logistics from pickup in Nigeria to delivery at your doorstep. Hassle-free shipping.",
  },
  {
    icon: FileCheck,
    title: "Customs Clearance",
    desc: "Expert customs documentation and clearance services. Smooth passage through international borders.",
  },
];

export default function Services() {
  return (
    <section className="bg-gray-50 px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold text-emerald sm:text-4xl">
          Our Services
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-center text-gray-600">
          Comprehensive cargo solutions tailored to your shipping needs.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="group rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald/10 text-emerald transition-colors group-hover:bg-emerald group-hover:text-white">
                  <Icon size={32} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-gray-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {service.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
