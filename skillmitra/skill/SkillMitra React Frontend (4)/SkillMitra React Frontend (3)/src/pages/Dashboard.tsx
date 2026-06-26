import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { 
  Briefcase, 
  FileText, 
  TrendingUp, 
  Clock,
  CheckCircle,
  DollarSign,
  Star,
  Users,
  Award,
  Calendar,
  ArrowUpRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface DashboardStats {
  totalOffers: number;
  activeOffers: number;
  completedOffers: number;
  totalRequests: number;
  pendingRequests: number;
  completedRequests: number;
  totalEarnings: number;
  averageRating: number;
  totalReviews: number;
  profileViews: number;
}

interface Activity {
  id: string;
  type: 'offer' | 'request' | 'review' | 'match' | 'payment';
  title: string;
  description: string;
  date: string;
  icon: any;
  color: string;
}

export function Dashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalOffers: 8,
    activeOffers: 5,
    completedOffers: 3,
    totalRequests: 12,
    pendingRequests: 4,
    completedRequests: 8,
    totalEarnings: 45000,
    averageRating: 4.5,
    totalReviews: 23,
    profileViews: 156
  });

  const [recentActivity] = useState<Activity[]>([
    {
      id: '1',
      type: 'offer',
      title: 'New job application',
      description: 'Someone applied for your Plumbing service offer',
      date: '2 hours ago',
      icon: Briefcase,
      color: 'text-blue-500'
    },
    {
      id: '2',
      type: 'review',
      title: 'New review received',
      description: 'Rajesh Kumar gave you 5 stars for Carpentry',
      date: '5 hours ago',
      icon: Star,
      color: 'text-yellow-500'
    },
    {
      id: '3',
      type: 'payment',
      title: 'Payment received',
      description: '₹2,500 received for Electrical work',
      date: '1 day ago',
      icon: DollarSign,
      color: 'text-green-500'
    },
    {
      id: '4',
      type: 'match',
      title: 'New match found',
      description: 'Your skills match with a new service request',
      date: '2 days ago',
      icon: Users,
      color: 'text-purple-500'
    }
  ]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
          Dashboard
        </h1>
        <p className="text-muted-foreground">Track your activity and performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="border-2 hover:border-primary/50 transition-all">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Offers
              </CardTitle>
              <Briefcase className="size-4 text-primary" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalOffers}</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-green-500">{stats.activeOffers} active</span>
              {' • '}
              <span>{stats.completedOffers} completed</span>
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-accent/50 transition-all">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Requests
              </CardTitle>
              <FileText className="size-4 text-accent" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalRequests}</div>
            <p className="text-xs text-muted-foreground mt-1">
              <span className="text-orange-500">{stats.pendingRequests} pending</span>
              {' • '}
              <span>{stats.completedRequests} completed</span>
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-green-500/50 transition-all">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Earnings
              </CardTitle>
              <DollarSign className="size-4 text-green-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{stats.totalEarnings.toLocaleString()}</div>
            <p className="text-xs text-green-500 mt-1 flex items-center gap-1">
              <TrendingUp className="size-3" />
              +12% from last month
            </p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-yellow-500/50 transition-all">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Avg. Rating
              </CardTitle>
              <Star className="size-4 text-yellow-500 fill-yellow-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.averageRating.toFixed(1)}</div>
            <p className="text-xs text-muted-foreground mt-1">
              From {stats.totalReviews} reviews
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Activity & Quick Actions */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Recent Activity</CardTitle>
                <CardDescription>Your latest updates and notifications</CardDescription>
              </div>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => {
                const Icon = activity.icon;
                return (
                  <div key={activity.id} className="flex gap-4 items-start">
                    <div className={`size-10 rounded-lg bg-muted flex items-center justify-center ${activity.color}`}>
                      <Icon className="size-5" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="font-medium text-sm">{activity.title}</p>
                      <p className="text-sm text-muted-foreground">{activity.description}</p>
                      <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Clock className="size-3" />
                        {activity.date}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link to="/offers">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Briefcase className="size-4" />
                Post New Offer
                <ArrowUpRight className="size-4 ml-auto" />
              </Button>
            </Link>
            <Link to="/requests">
              <Button variant="outline" className="w-full justify-start gap-2">
                <FileText className="size-4" />
                Create Request
                <ArrowUpRight className="size-4 ml-auto" />
              </Button>
            </Link>
            <Link to="/profile">
              <Button variant="outline" className="w-full justify-start gap-2">
                <Users className="size-4" />
                Edit Profile
                <ArrowUpRight className="size-4 ml-auto" />
              </Button>
            </Link>
            <Button variant="outline" className="w-full justify-start gap-2">
              <Calendar className="size-4" />
              Manage Schedule
              <ArrowUpRight className="size-4 ml-auto" />
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Performance Metrics */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Metrics</CardTitle>
          <CardDescription>Your profile statistics this month</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Users className="size-4" />
                <span className="text-sm">Profile Views</span>
              </div>
              <p className="text-2xl font-bold">{stats.profileViews}</p>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-primary" style={{ width: '75%' }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <CheckCircle className="size-4" />
                <span className="text-sm">Completion Rate</span>
              </div>
              <p className="text-2xl font-bold">92%</p>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-green-500" style={{ width: '92%' }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Clock className="size-4" />
                <span className="text-sm">Avg. Response Time</span>
              </div>
              <p className="text-2xl font-bold">2.5h</p>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-blue-500" style={{ width: '60%' }} />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Award className="size-4" />
                <span className="text-sm">Success Score</span>
              </div>
              <p className="text-2xl font-bold">88%</p>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div className="h-full bg-purple-500" style={{ width: '88%' }} />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
