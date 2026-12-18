import { Suspense } from "react";
import ServicesClient from "./ServicesClient";

export default function ServicesPage({ searchParams }) {
  return (
    <Suspense
      fallback={
        <div
          className="flex min-h-[50vh] items-center justify-center px-5 text-sm text-slate-500"
          role="status"
        >
          Chargement des services...
        </div>
      }
    >
      <ServicesPageContent searchParams={searchParams} />
    </Suspense>
  );
}

async function ServicesPageContent({ searchParams }) {
  const params = await searchParams;
  const requestedService =
    typeof params?.service === "string" ? params.service : null;

  return <ServicesClient requestedService={requestedService} />;
}
