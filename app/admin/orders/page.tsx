"use client";

import OrderCard from "@/components/admin/OrderCard";
import Loading from "@/components/ui/Loading";
import { OrderWithProducts } from "@/src/types";
import useSWR from "swr";

const OrdersPage = () => {
  const url = "/admin/orders/api";
  // const fetcher = () => fetch(url).then(res => res.json()).then(data => data)
  const fetcher = async (u: string): Promise<OrderWithProducts[]> => {
    const res = await fetch(u, { cache: "no-store" }); // evita cache estática en admin
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      throw Object.assign(new Error("Error al cargar órdenes"), {
        status: res.status,
        detail,
      });
    }
    return res.json();
  };
  const { data, error, isLoading, mutate } = useSWR<OrderWithProducts[]>(
    url, // ← key (normalmente la URL)
    fetcher, // ← SWR invoca fetcher pasándole `key` como 1er argumento
    {
      refreshInterval: 60000, // revalida cada 1 min (polling)
      revalidateOnFocus: false, // no revalidar al volver de otra pestaña
      revalidateOnReconnect: true, // revalida si vuelve la conexión
      dedupingInterval: 10000, // evita peticiones repetidas por 10s
      keepPreviousData: true, // evita “parpadeo” al revalidar
    }
  );

  if (isLoading) return <Loading title="Administrar Ordenes" cards={3} />;

  if (error)
    return (
      <div>
        Se produjo un error {error.status && `(HTTP ${error.status})`}
        <button onClick={() => mutate()}>Reintentar</button>
      </div>
    );
  if (!data) return null;

  return (
    <>
      <h1 className=" text-2xl my-10">Administrar Ordenes</h1>

      {data.length ? (
        <div className=" grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-5 mt-5">
          {data.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        <p className=" text-center">No hay ordenes pendientes</p>
      )}
    </>
  );
};

export default OrdersPage;