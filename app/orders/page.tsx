"use client"

import LatestOrderItem from "@/components/order/LatestOrderItem";
import Loading from "@/components/ui/Loading";
import Logo from "@/components/ui/Logo"
import { OrderWithProducts } from "@/src/types";
import useSWR from "swr";

const OrdersPage = () => {

    const url = "/orders/api";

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
  const { data, error, isLoading, mutate } = useSWR<OrderWithProducts[]>( url, fetcher, {
      refreshInterval: 60000, // revalida cada 1 min (polling)
      revalidateOnFocus: false, // no revalidar al volver de otra pestaña
      revalidateOnReconnect: true, // revalida si vuelve la conexión
      dedupingInterval: 10000, // evita peticiones repetidas por 10s
      keepPreviousData: true, // evita “parpadeo” al revalidar
    }
  );

  if (isLoading) return <Loading title="Ordenes Listas" cards={3} />;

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
        <h1 className=" text-center mt-20 text-6xl font-black">Ordenes Listas</h1>
        <Logo />

        {data.length ? (
            <div className=" grid grid-cols-2 gap-5 max-w-5xl mx-auto mt-10">
                {data.map(order => (
                    <LatestOrderItem 
                        key={order.id}
                        order={order}
                    />
                ))}
            </div>
        ) : (
            <p className=" text-center my-10">No hay ordenes listas</p>
        )}
    </>
  )
}

export default OrdersPage