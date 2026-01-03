import { useState } from 'react';
import { Package, MapPin, Phone, Truck, Clock, CheckCircle, Search, Filter, User, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface MedicineOrder {
  id: string;
  farmerId: string;
  farmerName: string;
  farmerPhone: string;
  location: string;
  items: { name: string; quantity: number; price: number }[];
  totalAmount: number;
  status: 'pending' | 'confirmed' | 'dispatched' | 'delivered';
  orderedAt: Date;
}

const mockOrders: MedicineOrder[] = [
  {
    id: '1',
    farmerId: 'f1',
    farmerName: 'Ramesh Kumar',
    farmerPhone: '+91 98765 43210',
    location: 'Ludhiana, Punjab',
    items: [
      { name: 'Neem Oil Spray', quantity: 2, price: 320 },
      { name: 'Copper Fungicide', quantity: 1, price: 450 },
    ],
    totalAmount: 1090,
    status: 'pending',
    orderedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: '2',
    farmerId: 'f2',
    farmerName: 'Suresh Patel',
    farmerPhone: '+91 87654 32109',
    location: 'Amritsar, Punjab',
    items: [
      { name: 'Bio-Fertilizer Pack', quantity: 3, price: 280 },
      { name: 'Organic Pesticide', quantity: 2, price: 385 },
    ],
    totalAmount: 1610,
    status: 'confirmed',
    orderedAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
  },
  {
    id: '3',
    farmerId: 'f3',
    farmerName: 'Mohan Singh',
    farmerPhone: '+91 76543 21098',
    location: 'Bathinda, Punjab',
    items: [
      { name: 'Trichoderma Culture', quantity: 5, price: 180 },
    ],
    totalAmount: 900,
    status: 'dispatched',
    orderedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    id: '4',
    farmerId: 'f4',
    farmerName: 'Gurpreet Kaur',
    farmerPhone: '+91 65432 10987',
    location: 'Patiala, Punjab',
    items: [
      { name: 'Sulfur Dust', quantity: 2, price: 290 },
      { name: 'Neem Cake', quantity: 1, price: 350 },
    ],
    totalAmount: 930,
    status: 'delivered',
    orderedAt: new Date(Date.now() - 48 * 60 * 60 * 1000),
  },
];

const statusConfig = {
  pending: { label: 'Pending', class: 'bg-warning/20 text-warning', icon: Clock },
  confirmed: { label: 'Confirmed', class: 'bg-info/20 text-info', icon: CheckCircle },
  dispatched: { label: 'Dispatched', class: 'bg-primary/20 text-primary', icon: Truck },
  delivered: { label: 'Delivered', class: 'bg-success/20 text-success', icon: CheckCircle },
};

export function MedicineOrders() {
  const [orders, setOrders] = useState<MedicineOrder[]>(mockOrders);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState<MedicineOrder | null>(null);
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredOrders = orders.filter(order => {
    const matchesSearch = 
      order.farmerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.items.some(item => item.name.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesFilter = filterStatus === 'all' || order.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const updateOrderStatus = (orderId: string, newStatus: MedicineOrder['status']) => {
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    setSelectedOrder(null);
  };

  const getNextStatus = (currentStatus: MedicineOrder['status']): MedicineOrder['status'] | null => {
    switch (currentStatus) {
      case 'pending': return 'confirmed';
      case 'confirmed': return 'dispatched';
      case 'dispatched': return 'delivered';
      default: return null;
    }
  };

  const formatTime = (date: Date) => {
    const hours = Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60));
    if (hours < 1) return 'Just now';
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  return (
    <div className="space-y-4">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search orders, farmer, medicine..."
          className="pl-12 h-12"
        />
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-2">
        {(['all', 'pending', 'confirmed', 'dispatched'] as const).map((status) => {
          const count = status === 'all' 
            ? orders.length 
            : orders.filter(o => o.status === status).length;
          const isActive = filterStatus === status;
          return (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`p-3 rounded-xl text-center transition-all ${
                isActive ? 'bg-primary text-primary-foreground' : 'card-elevated hover:bg-muted/50'
              }`}
            >
              <p className="text-xl font-bold">{count}</p>
              <p className="text-xs capitalize">{status === 'all' ? 'All' : status}</p>
            </button>
          );
        })}
      </div>

      {/* Orders Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-semibold text-foreground">Medicine Orders</h2>
        <Button variant="ghost" size="sm" className="gap-2">
          <Filter className="h-4 w-4" />
          Sort
        </Button>
      </div>

      {/* Orders List */}
      <div className="space-y-3">
        {filteredOrders.map((order) => {
          const config = statusConfig[order.status];
          const StatusIcon = config.icon;
          
          return (
            <div 
              key={order.id} 
              className="card-interactive p-4"
              onClick={() => setSelectedOrder(order)}
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                  <Package className="h-6 w-6 text-primary" />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-foreground">{order.farmerName}</h3>
                      <p className="text-sm text-muted-foreground">
                        {order.items.length} item{order.items.length > 1 ? 's' : ''} • ₹{order.totalAmount}
                      </p>
                    </div>
                    <Badge className={config.class}>
                      <StatusIcon className="h-3 w-3 mr-1" />
                      {config.label}
                    </Badge>
                  </div>

                  <div className="mt-2 flex items-center gap-3 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" />
                      {order.location}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {formatTime(order.orderedAt)}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {order.items.slice(0, 2).map((item, idx) => (
                        <span key={idx} className="text-xs bg-muted px-2 py-1 rounded-full">
                          {item.name}
                        </span>
                      ))}
                      {order.items.length > 2 && (
                        <span className="text-xs bg-muted px-2 py-1 rounded-full">
                          +{order.items.length - 2} more
                        </span>
                      )}
                    </div>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="gap-1.5"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(`tel:${order.farmerPhone.replace(/\s/g, '')}`, '_self');
                      }}
                    >
                      <Phone className="h-3.5 w-3.5" />
                      Call
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {filteredOrders.length === 0 && (
        <div className="card-elevated p-8 text-center">
          <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto mb-4">
            <Package className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">No orders found</h3>
          <p className="text-sm text-muted-foreground">No medicine orders match your search</p>
        </div>
      )}

      {/* Order Detail Dialog */}
      <Dialog open={!!selectedOrder} onOpenChange={() => setSelectedOrder(null)}>
        <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Order Details</DialogTitle>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              {/* Status Badge */}
              <div className="flex justify-center">
                <Badge className={`${statusConfig[selectedOrder.status].class} text-sm px-4 py-1`}>
                  {statusConfig[selectedOrder.status].label}
                </Badge>
              </div>

              {/* Farmer Info */}
              <div className="p-4 bg-muted/50 rounded-xl space-y-3">
                <div className="flex items-center gap-3">
                  <User className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Farmer</p>
                    <p className="font-medium">{selectedOrder.farmerName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Phone</p>
                    <p className="font-medium">{selectedOrder.farmerPhone}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Delivery Address</p>
                    <p className="font-medium">{selectedOrder.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-primary" />
                  <div>
                    <p className="text-xs text-muted-foreground">Ordered</p>
                    <p className="font-medium">{formatTime(selectedOrder.orderedAt)}</p>
                  </div>
                </div>
              </div>

              {/* Order Items */}
              <div>
                <h4 className="font-semibold mb-3">Order Items</h4>
                <div className="space-y-2">
                  {selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="font-semibold">₹{item.price * item.quantity}</p>
                    </div>
                  ))}
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t">
                  <p className="font-semibold">Total Amount</p>
                  <p className="text-lg font-bold text-primary">₹{selectedOrder.totalAmount}</p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2">
                <Button 
                  variant="outline" 
                  className="flex-1 gap-2"
                  onClick={() => window.open(`tel:${selectedOrder.farmerPhone.replace(/\s/g, '')}`, '_self')}
                >
                  <Phone className="h-4 w-4" />
                  Call Farmer
                </Button>
                {getNextStatus(selectedOrder.status) && (
                  <Button 
                    className="flex-1 gap-2"
                    onClick={() => updateOrderStatus(selectedOrder.id, getNextStatus(selectedOrder.status)!)}
                  >
                    <Truck className="h-4 w-4" />
                    {selectedOrder.status === 'pending' && 'Confirm Order'}
                    {selectedOrder.status === 'confirmed' && 'Dispatch Now'}
                    {selectedOrder.status === 'dispatched' && 'Mark Delivered'}
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
