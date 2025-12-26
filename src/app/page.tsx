"use client";

import { ProductGrid } from "@/components/organisms/ProductGrid";
import { TicketSidebar } from "@/components/organisms/TicketSidebar";
import { useEffect } from "react";

export default function POSPage() {
  // Evitar scroll en mobile, app-like feel
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = "auto"; };
  }, []);

  return (
    <div className="flex h-screen max-h-screen overflow-hidden bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-white via-[#E7E5DF] to-[#D3D0CB]">
      {/* Área Principal: Grid de Productos */}
      <main className="flex-1 p-4 md:p-6 overflow-hidden h-full">
        <ProductGrid />
      </main>

      {/* Sidebar: Ticket (Fijo a la derecha en Desktop, drawer en mobile (TODO)) */}
      <aside className="w-[400px] h-full hidden md:block z-10">
        <TicketSidebar />
      </aside>

      {/* Mobile View Placeholder */}
      <div className="md:hidden absolute bottom-0 w-full p-4 bg-white/80 backdrop-blur-md border-t">
        <p className="text-center text-sm text-muted-foreground">Vista móvil optimizada en progreso. Use desktop por ahora.</p>
      </div>
    </div>
  );
}
