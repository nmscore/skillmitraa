import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { RadioGroup, RadioGroupItem } from '../components/ui/radio-group';
import { 
  CreditCard, 
  Wallet, 
  Building2, 
  Smartphone, 
  CheckCircle, 
  Clock, 
  XCircle,
  Download,
  Eye,
  DollarSign,
  TrendingUp
} from 'lucide-react';
import { toast } from 'sonner';

interface Transaction {
  id: string;
  type: 'received' | 'paid';
  amount: number;
  serviceName: string;
  userName: string;
  date: string;
  status: 'completed' | 'pending' | 'failed';
  paymentMethod: string;
}

export function Payment() {
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [amount, setAmount] = useState('');

  const [transactions] = useState<Transaction[]>([
    {
      id: 'TXN001',
      type: 'received',
      amount: 2500,
      serviceName: 'Electrical Work',
      userName: 'Priya Singh',
      date: '2025-10-12',
      status: 'completed',
      paymentMethod: 'UPI'
    },
    {
      id: 'TXN002',
      type: 'paid',
      amount: 1800,
      serviceName: 'Carpentry Service',
      userName: 'Rajesh Kumar',
      date: '2025-10-10',
      status: 'completed',
      paymentMethod: 'Card'
    },
    {
      id: 'TXN003',
      type: 'received',
      amount: 3200,
      serviceName: 'Plumbing Repair',
      userName: 'Amit Patel',
      date: '2025-10-08',
      status: 'completed',
      paymentMethod: 'Wallet'
    },
    {
      id: 'TXN004',
      type: 'paid',
      amount: 1500,
      serviceName: 'Painting Work',
      userName: 'Sneha Reddy',
      date: '2025-10-05',
      status: 'pending',
      paymentMethod: 'Bank Transfer'
    }
  ]);

  const totalReceived = transactions
    .filter(t => t.type === 'received' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const totalPaid = transactions
    .filter(t => t.type === 'paid' && t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalReceived - totalPaid;

  const handlePayment = () => {
    if (!amount || parseFloat(amount) <= 0) {
      toast.error('Please enter a valid amount');
      return;
    }

    toast.success('Payment processed successfully!');
    setAmount('');
  };

  const getStatusIcon = (status: Transaction['status']) => {
    const icons = {
      completed: <CheckCircle className="size-4 text-green-500" />,
      pending: <Clock className="size-4 text-yellow-500" />,
      failed: <XCircle className="size-4 text-red-500" />
    };
    return icons[status];
  };

  const getStatusBadge = (status: Transaction['status']) => {
    const variants = {
      completed: 'default' as const,
      pending: 'secondary' as const,
      failed: 'destructive' as const
    };
    return <Badge variant={variants[status]}>{status}</Badge>;
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
          Payments & Transactions
        </h1>
        <p className="text-muted-foreground">Manage your payments and view transaction history</p>
      </div>

      {/* Balance Cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-2 hover:border-green-500/50 transition-all">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Received
              </CardTitle>
              <TrendingUp className="size-4 text-green-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">₹{totalReceived.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">From completed services</p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-red-500/50 transition-all">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Paid
              </CardTitle>
              <DollarSign className="size-4 text-red-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-500">₹{totalPaid.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">For services received</p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-primary/50 transition-all">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Balance
              </CardTitle>
              <Wallet className="size-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{balance.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground mt-1">Available to withdraw</p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-accent/50 transition-all">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Transactions
              </CardTitle>
              <CheckCircle className="size-4 text-accent" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{transactions.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Total this month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Payment Form */}
        <Card className="border-2 lg:col-span-1">
          <CardHeader>
            <CardTitle>Make a Payment</CardTitle>
            <CardDescription>Process a new payment transaction</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Amount (₹)</Label>
              <Input
                type="number"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </div>

            <div className="space-y-3">
              <Label>Payment Method</Label>
              <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
                <div className="flex items-center space-x-2 border rounded-lg p-3 cursor-pointer hover:bg-muted/50">
                  <RadioGroupItem value="card" id="card" />
                  <Label htmlFor="card" className="flex-1 cursor-pointer flex items-center gap-2">
                    <CreditCard className="size-4" />
                    Credit/Debit Card
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-lg p-3 cursor-pointer hover:bg-muted/50">
                  <RadioGroupItem value="upi" id="upi" />
                  <Label htmlFor="upi" className="flex-1 cursor-pointer flex items-center gap-2">
                    <Smartphone className="size-4" />
                    UPI
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-lg p-3 cursor-pointer hover:bg-muted/50">
                  <RadioGroupItem value="wallet" id="wallet" />
                  <Label htmlFor="wallet" className="flex-1 cursor-pointer flex items-center gap-2">
                    <Wallet className="size-4" />
                    Wallet
                  </Label>
                </div>
                <div className="flex items-center space-x-2 border rounded-lg p-3 cursor-pointer hover:bg-muted/50">
                  <RadioGroupItem value="bank" id="bank" />
                  <Label htmlFor="bank" className="flex-1 cursor-pointer flex items-center gap-2">
                    <Building2 className="size-4" />
                    Bank Transfer
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <Separator />

            <Button onClick={handlePayment} className="w-full">
              Process Payment
            </Button>
          </CardContent>
        </Card>

        {/* Transaction History */}
        <Card className="border-2 lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Transaction History</CardTitle>
                <CardDescription>All your payment transactions</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Download className="size-4 mr-2" />
                Export
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {transactions.map((transaction) => (
                <Card key={transaction.id}>
                  <CardContent className="pt-4">
                    <div className="flex items-start justify-between">
                      <div className="flex gap-3 flex-1">
                        <div className={`size-10 rounded-lg flex items-center justify-center ${
                          transaction.type === 'received' 
                            ? 'bg-green-100 text-green-600' 
                            : 'bg-red-100 text-red-600'
                        }`}>
                          <DollarSign className="size-5" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 mb-1">
                            <div>
                              <p className="font-medium text-sm">{transaction.serviceName}</p>
                              <p className="text-xs text-muted-foreground">
                                {transaction.type === 'received' ? 'From' : 'To'} {transaction.userName}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className={`font-bold ${
                                transaction.type === 'received' 
                                  ? 'text-green-600' 
                                  : 'text-red-600'
                              }`}>
                                {transaction.type === 'received' ? '+' : '-'}₹{transaction.amount.toLocaleString()}
                              </p>
                              {getStatusBadge(transaction.status)}
                            </div>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground mt-2">
                            <span className="flex items-center gap-1">
                              {getStatusIcon(transaction.status)}
                              {transaction.status}
                            </span>
                            <span>{transaction.paymentMethod}</span>
                            <span>{new Date(transaction.date).toLocaleDateString()}</span>
                            <span className="text-primary">ID: {transaction.id}</span>
                          </div>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon" className="ml-2">
                        <Eye className="size-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
