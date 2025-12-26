import { useEffect } from "react";
import { useStore } from "@/lib/context/StoreContext";
import { Card } from "../atoms/Card";
import { formatCurrency } from "@/lib/utils/format";
import { ArrowLeft, Ban, Calendar, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Button } from "../atoms/Button";

export const SalesHistory = () => {
    const { sales, loadTodaySales, loading } = useStore();

    useEffect(() => {
        loadTodaySales();
    }, [loadTodaySales]);

    const totalSales = sales.reduce((acc, sale) => acc + sale.total, 0);

    return (
        <div className="space-y-6">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Link href="/">
                        <Button variant="ghost" size="icon">
                            <ArrowLeft className="h-6 w-6" />
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-3xl font-bold tracking-tight text-foreground">Historial de Ventas</h1>
                        <p className="text-muted-foreground">Ventas realizadas hoy ({new Date().toLocaleDateString()})</p>
                    </div>
                </div>

                <Card className="px-6 py-3 bg-primary/10 border-primary/20 backdrop-blur-md">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary rounded-lg text-white">
                            <TrendingUp className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground font-medium">Total Ventas Hoy</p>
                            <p className="text-2xl font-bold text-primary">{formatCurrency(totalSales)}</p>
                        </div>
                    </div>
                </Card>
            </header>

            {!loading && sales.length === 0 ? (
                <div className="flex flex-col items-center justify-center min-h-[400px] text-muted-foreground opacity-60">
                    <Ban className="h-16 w-16 mb-4" />
                    <h3 className="text-xl font-medium">No hay ventas registradas hoy</h3>
                    <p>Las ventas que realices aparecerán aquí.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 gap-4">
                    {sales.map((sale) => (
                        <Card key={sale.id} className="p-4 transition-all hover:bg-white/50">
                            <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
                                <div className="flex flex-col gap-1">
                                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                        <Calendar className="h-4 w-4" />
                                        <span>{new Date(sale.date).toLocaleTimeString()}</span>
                                        <span className="text-xs px-2 py-0.5 bg-neutral/10 rounded-full font-mono text-neutral-500">
                                            ID: {sale.id.slice(0, 8)}
                                        </span>
                                    </div>
                                    <div className="font-semibold text-lg">
                                        {sale.items.length} productos
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                        {sale.items.map(i => `${i.quantity}x ${i.name}`).join(", ")}
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="text-right">
                                        <p className="text-sm text-muted-foreground">Total</p>
                                        <p className="text-xl font-bold text-primary">{formatCurrency(sale.total)}</p>
                                    </div>
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
};
