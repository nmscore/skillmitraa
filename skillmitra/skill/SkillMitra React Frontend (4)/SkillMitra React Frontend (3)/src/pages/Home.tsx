import { Link } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Briefcase, FileText, Users, Star, ArrowRight, MessageSquare, Calendar, CreditCard, LayoutDashboard, Shield, TrendingUp } from 'lucide-react';

export function Home() {
  return (
    <div className="space-y-16 pb-12 pt-6 px-4">
      {/* Hero Section - Professional with SOLID BLUE BACKGROUND */}
      <div className="text-center space-y-6 py-20 rounded-3xl shadow-2xl border-4 border-orange-500" style={{ background: 'linear-gradient(to bottom right, #2563eb, #0d9488, #0891b2)' }}>
        
        {/* Animated Badge */}
        <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-orange-500 border-2 border-white backdrop-blur-sm animate-fade-in-up shadow-2xl hover:shadow-orange-500/50 transition-all hover:scale-105">
          <Users className="size-6 text-white animate-pulse" />
          <span className="text-base font-bold text-white">🇮🇳 Connecting Professionals Across India</span>
        </div>
        
        {/* Hero Title */}
        <h1 className="text-5xl md:text-7xl font-bold animate-fade-in-up text-white drop-shadow-lg" style={{ animationDelay: '0.1s' }}>
          Find Expert Skills, Grow Your Career
        </h1>
        
        {/* Subtitle */}
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-white animate-fade-in-up leading-relaxed font-normal px-4 drop-shadow-lg" style={{ animationDelay: '0.2s' }}>
          Connect with verified professionals, offer your expertise, and build meaningful business relationships. 
          SkillMitra is India's trusted platform for <span className="text-orange-300 font-semibold bg-blue-900/30 px-2 py-1 rounded">professional services</span>.
        </p>
        
        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
          <Link to="/offers">
            <Button size="lg" className="gap-2 bg-orange-500 hover:bg-orange-600 text-white hover:scale-105 transition-all shadow-xl group font-semibold text-lg px-8 py-6 border-2 border-white">
              Browse Services
              <ArrowRight className="size-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
          <Link to="/signup">
            <Button size="lg" className="gap-2 bg-white text-blue-700 hover:bg-orange-50 hover:text-orange-600 border-2 border-white hover:scale-105 transition-all shadow-xl font-semibold text-lg px-8 py-6">
              Get Started Free
            </Button>
          </Link>
        </div>
      </div>

      {/* Features Section with Enhanced Cards */}
      <div className="space-y-6 container mx-auto">
        <div className="text-center space-y-4 rounded-2xl py-8 border-l-4 border-orange-500 shadow-xl" style={{ background: 'linear-gradient(to right, #1e293b, #1e3a8a)' }}>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Why Choose SkillMitra?
          </h2>
          <p className="text-slate-300 text-lg font-normal">Professional services marketplace you can trust</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          <Card className="border-2 border-blue-200 hover:border-orange-400 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-white">
            <CardHeader>
              <div className="size-16 rounded-xl bg-blue-600 flex items-center justify-center mb-4 shadow-lg">
                <Briefcase className="size-8 text-white" />
              </div>
              <CardTitle className="text-2xl text-slate-800 font-bold">Offer Your Skills</CardTitle>
              <CardDescription className="text-base text-slate-600 font-normal">
                Showcase your expertise and connect with clients seeking professional services
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/offers">
                <Button className="gap-2 bg-blue-600 text-white hover:bg-blue-700 transition-all font-semibold text-base w-full">
                  View Offers
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 border-teal-200 hover:border-orange-400 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-white">
            <CardHeader>
              <div className="size-16 rounded-xl bg-teal-600 flex items-center justify-center mb-4 shadow-lg">
                <FileText className="size-8 text-white" />
              </div>
              <CardTitle className="text-2xl text-slate-800 font-bold">Find Services</CardTitle>
              <CardDescription className="text-base text-slate-600 font-normal">
                Post your requirements and hire verified professionals for your projects
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/requests">
                <Button className="gap-2 bg-teal-600 text-white hover:bg-teal-700 transition-all font-semibold text-base w-full">
                  View Requests
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="border-2 border-orange-200 hover:border-orange-400 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 bg-white">
            <CardHeader>
              <div className="size-16 rounded-xl bg-orange-600 flex items-center justify-center mb-4 shadow-lg">
                <Star className="size-8 text-white" />
              </div>
              <CardTitle className="text-2xl text-slate-800 font-bold">Build Reputation</CardTitle>
              <CardDescription className="text-base text-slate-600 font-normal">
                Earn ratings and reviews to establish credibility in the marketplace
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/profile">
                <Button className="gap-2 bg-orange-600 text-white hover:bg-orange-700 transition-all font-semibold text-base w-full">
                  Your Profile
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Stats Section */}
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-10 bg-white rounded-2xl border-2 border-slate-200 shadow-lg">
          <div className="text-center space-y-2">
            <div className="text-4xl md:text-5xl font-bold text-blue-700">5,000+</div>
            <div className="text-sm font-medium text-slate-600 uppercase tracking-wide">Active Professionals</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-4xl md:text-5xl font-bold text-teal-700">12,000+</div>
            <div className="text-sm font-medium text-slate-600 uppercase tracking-wide">Services Listed</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-4xl md:text-5xl font-bold text-orange-600">8,500+</div>
            <div className="text-sm font-medium text-slate-600 uppercase tracking-wide">Projects Completed</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-4xl md:text-5xl font-bold text-slate-700">4.8★</div>
            <div className="text-sm font-medium text-slate-600 uppercase tracking-wide">Average Rating</div>
          </div>
        </div>
      </div>

      {/* Powerful Features Section */}
      <div className="space-y-8 container mx-auto">
        <div className="text-center space-y-4 rounded-2xl py-8 border-l-4 border-orange-500 shadow-xl" style={{ background: 'linear-gradient(to right, #1e293b, #1e3a8a)' }}>
          <h2 className="text-4xl md:text-5xl font-bold text-white">
            Powerful Platform Features
          </h2>
          <p className="text-slate-300 text-lg font-normal">Everything you need to succeed in one place</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <Card className="group border-2 hover:border-blue-500/50 transition-all hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1 relative overflow-hidden bg-white dark:bg-slate-900">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="relative">
              <div className="size-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all">
                <LayoutDashboard className="size-6 text-white" />
              </div>
              <CardTitle className="text-lg text-slate-900 dark:text-slate-100">Dashboard</CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400">
                Track your earnings, ratings, and activity in one place
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/dashboard">
                <Button variant="ghost" size="sm" className="gap-2 text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950 group/btn">
                  View Dashboard
                  <ArrowRight className="size-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="group border-2 hover:border-green-500/50 transition-all hover:shadow-xl hover:shadow-green-500/10 hover:-translate-y-1 relative overflow-hidden bg-white dark:bg-slate-900">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="relative">
              <div className="size-12 rounded-xl bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all">
                <MessageSquare className="size-6 text-white" />
              </div>
              <CardTitle className="text-lg text-slate-900 dark:text-slate-100">Real-time Messaging</CardTitle>
              <CardDescription className="text-slate-600 dark:text-slate-400">
                Chat directly with clients and service providers
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/messages">
                <Button variant="ghost" size="sm" className="gap-2 text-green-600 dark:text-green-400 hover:bg-green-50 dark:hover:bg-green-950 group/btn">
                  Open Messages
                  <ArrowRight className="size-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="group border-2 hover:border-secondary/50 transition-all hover:shadow-xl hover:shadow-purple-500/10 hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="relative">
              <div className="size-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all">
                <Calendar className="size-6 text-white" />
              </div>
              <CardTitle className="text-lg">Smart Booking</CardTitle>
              <CardDescription>
                Schedule appointments with easy calendar integration
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/booking">
                <Button variant="ghost" size="sm" className="gap-2 hover:bg-purple-50 group/btn">
                  Manage Bookings
                  <ArrowRight className="size-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="group border-2 hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-orange-500/10 hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="relative">
              <div className="size-12 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all">
                <CreditCard className="size-6 text-white" />
              </div>
              <CardTitle className="text-lg">Secure Payments</CardTitle>
              <CardDescription>
                Multiple payment options with transaction tracking
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/payment">
                <Button variant="ghost" size="sm" className="gap-2 hover:bg-orange-50 group/btn">
                  View Payments
                  <ArrowRight className="size-4 group-hover/btn:translate-x-1 transition-transform" />
                </Button>
              </Link>
            </CardContent>
          </Card>

          <Card className="group border-2 hover:border-accent/50 transition-all hover:shadow-xl hover:shadow-yellow-500/10 hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="relative">
              <div className="size-12 rounded-xl bg-gradient-to-br from-yellow-500 to-yellow-600 flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all">
                <Star className="size-6 text-white" />
              </div>
              <CardTitle className="text-lg">Reviews & Ratings</CardTitle>
              <CardDescription>
                Build trust with verified reviews and ratings system
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button variant="ghost" size="sm" className="gap-2 hover:bg-yellow-50 group/btn">
                See Reviews
                <ArrowRight className="size-4 group-hover/btn:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          <Card className="group border-2 hover:border-secondary/50 transition-all hover:shadow-xl hover:shadow-red-500/10 hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            <CardHeader className="relative">
              <div className="size-12 rounded-xl bg-gradient-to-br from-red-500 to-red-600 flex items-center justify-center mb-4 shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all">
                <TrendingUp className="size-6 text-white" />
              </div>
              <CardTitle className="text-lg">Advanced Search</CardTitle>
              <CardDescription>
                Filter by skills, location, price, and ratings
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Link to="/offers">
                <Button variant="ghost" size="sm" className="gap-2">
                  Try Search
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* CTA Section */}
      <Card className="border-2 border-primary/30 bg-gradient-to-br from-primary/5 via-accent/5 to-secondary/5">
        <CardContent className="p-12 text-center space-y-4">
          <Shield className="size-16 mx-auto text-primary" />
          <h2 className="text-3xl font-bold">Join SkillMitra Today</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Connect with thousands of skilled professionals and clients in your community. 
            Start earning or find the help you need with our secure, feature-rich platform.
          </p>
          <div className="flex gap-3 justify-center pt-4">
            <Link to="/signup">
              <Button size="lg" className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90">
                Get Started Free
                <ArrowRight className="size-4" />
              </Button>
            </Link>
            <Link to="/offers">
              <Button size="lg" variant="outline" className="border-2 border-primary/50">
                Explore Services
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}