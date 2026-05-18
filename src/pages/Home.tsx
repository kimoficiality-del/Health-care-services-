import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Shield, 
  Users, 
  ArrowRight, 
  Sparkles, 
  Calendar,
  MessageSquare,
  Activity,
  Droplets
} from 'lucide-react';
import { motion } from 'motion/react';

const Home = () => {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white pt-16 pb-24 lg:pt-24 lg:pb-32">
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2 text-center lg:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 text-brand-purple text-sm font-medium mb-6">
                  <Sparkles className="w-4 h-4" />
                  <span>Empowering Sickle Cell Warriors Worldwide</span>
                </div>
                <h1 className="text-5xl lg:text-7xl font-bold mb-6 leading-tight">
                  Strength in <span className="text-brand-purple">Community</span>, <br />
                  Hope in <span className="text-brand-blue">Technology</span>.
                </h1>
                <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0">
                  Sickle Cell Warrior Hub is a digital sanctuary for patients, caregivers, and medical professionals. Together, we spread awareness, share stories, and build a future of better health.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                  <Button size="lg" className="rounded-full bg-brand-purple hover:bg-purple-700 h-14 px-8 text-lg shadow-lg shadow-purple-200" asChild>
                    <Link to="/auth">Join the Community <ArrowRight className="ml-2 w-5 h-5" /></Link>
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full h-14 px-8 text-lg border-2" asChild>
                    <Link to="/about">Learn More</Link>
                  </Button>
                </div>
              </motion.div>
            </div>
            
            <div className="lg:w-1/2">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="relative"
              >
                <div className="absolute inset-0 bg-gradient-to-tr from-purple-100 to-blue-100 rounded-3xl blur-3xl opacity-50 -z-10"></div>
                <div className="bg-white p-8 rounded-3xl shadow-2xl shadow-blue-100 border relative">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
                        <Heart className="w-10 h-10 text-brand-red mb-4" />
                        <h3 className="font-bold">Support</h3>
                        <p className="text-xs text-slate-500">24/7 Emotional support network</p>
                      </div>
                      <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                        <Activity className="w-10 h-10 text-brand-blue mb-4" />
                        <h3 className="font-bold">Tracking</h3>
                        <p className="text-xs text-slate-500">Pain and symptom logs</p>
                      </div>
                    </div>
                    <div className="space-y-4 translate-y-8">
                      <div className="bg-purple-50 p-6 rounded-2xl border border-purple-100">
                        <Users className="w-10 h-10 text-brand-purple mb-4" />
                        <h3 className="font-bold">Community</h3>
                        <p className="text-xs text-slate-500">Connect with local warriors</p>
                      </div>
                      <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
                        <Sparkles className="w-10 h-10 text-amber-500 mb-4" />
                        <h3 className="font-bold">AI Assistant</h3>
                        <p className="text-xs text-slate-500">Personalized health guidance</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Warriors Joined', value: '12K+' },
              { label: 'Stories Shared', value: '3.5K' },
              { label: 'Blood Donations', value: '850+' },
              { label: 'Active Doctors', value: '120+' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                <div className="text-sm text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Campaigns Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold mb-4">Ongoing Awareness Campaigns</h2>
              <p className="text-slate-600">Join our global initiatives to raise awareness and support for sickle cell disease. Your participation makes a difference.</p>
            </div>
            <Button variant="ghost" className="text-brand-purple hover:text-brand-purple hover:bg-purple-50">View all events <ArrowRight className="ml-2 w-4 h-4" /></Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <CampaignCard 
              title="Red Blood Drive 2024"
              date="June 19, 2024"
              location="San Francisco, CA"
              type="Health"
              image="https://images.unsplash.com/photo-1615461066841-6116ecaaba7f?auto=format&fit=crop&q=80&w=800"
            />
            <CampaignCard 
              title="Warrior Voices Webinar"
              date="July 12, 2024"
              location="Virtual Event"
              type="Community"
              image="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800"
            />
            <CampaignCard 
              title="Purple Ribbon Walk"
              date="Sept 20, 2024"
              location="London, UK"
              type="Awareness"
              image="https://images.unsplash.com/photo-1532187875605-1ef6ec2360ee?auto=format&fit=crop&q=80&w=800"
            />
          </div>
        </div>
      </section>

      {/* Blood Donation Call to Action */}
      <section className="py-24 bg-brand-red text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-1/2">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Donate Blood, Save a Warrior.</h2>
              <p className="text-lg text-white/80 mb-8">
                Blood transfusions are critical for individuals with sickle cell disease. Your donation can prevent pain crises and save lives. Find a donation center near you today.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="rounded-full bg-white text-brand-red hover:bg-slate-100 px-8">Find a Center</Button>
                <Button size="lg" variant="outline" className="rounded-full border-white text-white hover:bg-white/10 px-8">Our Impact</Button>
              </div>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="w-64 h-64 md:w-80 md:h-80 bg-white/20 rounded-full flex items-center justify-center animate-pulse">
                <Droplets className="w-32 h-32 md:w-40 md:h-40 text-white" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Access Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How can we help you today?</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">Access the core features of the platform designed specifically for the needs of our warriors and caregivers.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <QuickLink i={0} icon={MessageSquare} title="Forums" desc="Discuss with others" path="/community" color="purple" />
            <QuickLink i={1} icon={Activity} title="Health Logs" desc="Track your symptoms" path="/dashboard" color="blue" />
            <QuickLink i={2} icon={Shield} title="Emergency" desc="Medical guidelines" path="/emergency" color="red" />
            <QuickLink i={3} icon={Calendar} title="Reminders" desc="Meds & appointments" path="/dashboard" color="amber" />
          </div>
        </div>
      </section>
    </div>
  );
};

const CampaignCard = ({ title, date, location, type, image }: any) => (
  <div className="group cursor-pointer">
    <div className="relative h-64 mb-4 overflow-hidden rounded-2xl shadow-md">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute top-4 left-4">
        <span className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-slate-900">{type}</span>
      </div>
    </div>
    <h3 className="text-xl font-bold group-hover:text-brand-purple transition-colors mb-2">{title}</h3>
    <div className="flex items-center gap-4 text-sm text-slate-500">
      <div className="flex items-center gap-1">
        <Calendar className="w-4 h-4" />
        {date}
      </div>
      <div className="flex items-center gap-1">
        <Shield className="w-4 h-4" />
        {location}
      </div>
    </div>
  </div>
);

const QuickLink = ({ icon: Icon, title, desc, path, color, i }: any) => {
  const colors: any = {
    purple: 'bg-purple-50 text-brand-purple',
    blue: 'bg-blue-50 text-brand-blue',
    red: 'bg-red-50 text-brand-red',
    amber: 'bg-amber-50 text-amber-600'
  }
  return (
    <Link to={path}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ delay: i * 0.1 }}
        className="p-6 rounded-2xl border border-slate-100 hover:border-slate-200 hover:shadow-lg transition-all group"
      >
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${colors[color]}`}>
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="font-bold text-lg mb-1">{title}</h3>
        <p className="text-sm text-slate-500">{desc}</p>
      </motion.div>
    </Link>
  )
}

export default Home;
