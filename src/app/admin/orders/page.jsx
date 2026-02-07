import { createClient } from '@/utils/supabase/server'
import { BadgeCheck, Clock, Truck, XCircle } from 'lucide-react'

const statusConfig = {
    pending: { icon: Clock, color: 'text-yellow-500 bg-yellow-500/10' },
    processing: { icon: BadgeCheck, color: 'text-blue-500 bg-blue-500/10' },
    shipped: { icon: Truck, color: 'text-purple-500 bg-purple-500/10' },
    delivered: { icon: BadgeCheck, color: 'text-green-500 bg-green-500/10' },
    cancelled: { icon: XCircle, color: 'text-red-500 bg-red-500/10' },
}

export default async function OrdersPage() {
    const supabase = await createClient()
    const { data: orders } = await supabase
        .from('orders')
        .select('*, profiles(email, full_name)')
        .order('created_at', { ascending: false })

    return (
        <div className="p-8 space-y-8">
            <h2 className="text-3xl font-bold tracking-tight">Orders</h2>
            <div className="rounded-md border bg-card text-card-foreground shadow-sm">
                <table className="w-full text-sm">
                    <thead>
                        <tr className="border-b">
                            <th className="h-12 px-4 text-left font-medium">Order ID</th>
                            <th className="h-12 px-4 text-left font-medium">Customer</th>
                            <th className="h-12 px-4 text-left font-medium">Status</th>
                            <th className="h-12 px-4 text-left font-medium">Total</th>
                            <th className="h-12 px-4 text-right font-medium">Date</th>
                        </tr>
                    </thead>
                    <tbody>
                        {orders?.map((order) => {
                            const StatusIcon = statusConfig[order.status]?.icon || Clock
                            const statusColor = statusConfig[order.status]?.color || 'text-gray-500'
                            return (
                                <tr key={order.id} className="border-b hover:bg-muted/50">
                                    <td className="p-4 font-mono text-xs">{order.id.slice(0, 8)}...</td>
                                    <td className="p-4">
                                        <div className="flex flex-col">
                                            <span className="font-medium">{order.profiles?.full_name || 'Guest'}</span>
                                            <span className="text-xs text-muted-foreground">{order.profiles?.email}</span>
                                        </div>
                                    </td>
                                    <td className="p-4">
                                        <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColor}`}>
                                            <StatusIcon className="mr-1 h-3 w-3" />
                                            {order.status}
                                        </span>
                                    </td>
                                    <td className="p-4">${order.total}</td>
                                    <td className="p-4 text-right">{new Date(order.created_at).toLocaleDateString()}</td>
                                </tr>
                            )
                        })}
                        {(!orders || orders.length === 0) && (
                            <tr><td colSpan={5} className="p-4 text-center text-muted-foreground">No orders found.</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    )
}
