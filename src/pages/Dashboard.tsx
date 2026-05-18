import React, { useState, useEffect } from 'react';
import { useFirebase } from '@/src/components/FirebaseProvider';
import { useNavigate } from 'react-router-dom';
import { 
  Plus, 
  Activity, 
  Heart, 
  Droplets, 
  Calendar, 
  Bell, 
  TrendingUp, 
  BrainCircuit,
  ChevronRight,
  Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  orderBy, 
  limit, 
  onSnapshot 
} from 'firebase/firestore';
import { db } from '@/src/lib/firebase';
import { getWellnessRecommendations } from '@/src/lib/gemini';
import { toast } from 'sonner';
import { motion } from 'motion/react';

const Dashboard = () => {
  const { user, profile, loading: authLoading } = useFirebase();
  const navigate = useNavigate();
  const [logs, setLogs] = useState<any[]>([]);
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [isLogging, setIsLogging] = useState(false);
  const [isGeneratingRecs, setIsGeneratingRecs] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      navigate('/auth');
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user) return;

    const q = query(
      collection(db, 'wellnessLogs'),
      where('userId', '==', user.uid),
      orderBy('timestamp', 'desc'),
      limit(10)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      setLogs(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });

    return () => unsubscribe();
  }, [user]);

  const generateRecs = async () => {
    if (!user || logs.length === 0) return;
    setIsGeneratingRecs(true);
    try {
      const recs = await getWellnessRecommendations({ profile, logs: logs.slice(0, 5) });
      setRecommendations(recs);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGeneratingRecs(false);
    }
  };

  const logMetric = async (type: string, level: number) => {
    if (!user) return;
    try {
      await addDoc(collection(db, 'wellnessLogs'), {
        userId: user.uid,
        type,
        level,
        timestamp: new Date().toISOString(),
        note: ''
      });
      toast.success(`${type.charAt(0).toUpperCase() + type.slice(1)} logged!`);
      if (logs.length > 3) generateRecs();
    } catch (error) {
      toast.error("Failed to log entry");
    }
  };

  if (authLoading) return <div className="h-screen flex items-center justify-center">Loading your wellness hub...</div>;

  return (
    <div className="container mx-auto px-4 py-12 max-w-7xl">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
        <div>
          <h1 className="text-3xl font-bold font-display">Hello, {profile?.displayName || 'Warrior'}</h1>
          <p className="text-slate-500">Track your symptoms and stay on top of your wellness.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" onClick={generateRecs} disabled={isGeneratingRecs}>
            <BrainCircuit className="w-4 h-4 mr-2" />
            {isGeneratingRecs ? "Thinking..." : "Refresh Suggestions"}
          </Button>
          <Button className="bg-brand-purple hover:bg-purple-700">
            <Plus className="w-4 h-4 mr-2" />
            Add Reminder
          </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Quick Actions & Stats */}
        <div className="lg:col-span-2 space-y-8">
          {/* Quick Track */}
          <Card className="bg-gradient-to-br from-brand-purple/5 to-brand-blue/5 border-brand-purple/10">
            <CardHeader>
              <CardTitle className="text-lg">Quick Track</CardTitle>
              <CardDescription>How are you feeling right now?</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span>Pain Level</span>
                    <span className="text-brand-red">Scale 1-10</span>
                  </div>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map(v => (
                      <button 
                        key={v} 
                        onClick={() => logMetric('pain', v)}
                        className="flex-1 h-10 rounded-lg bg-white border hover:border-brand-red hover:text-brand-red transition-all flex items-center justify-center font-bold"
                      >
                        {v}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span>Mood</span>
                    <span className="text-brand-purple">Daily Check</span>
                  </div>
                  <div className="flex gap-2">
                    {['😔', '😐', '😊', '💪', '✨'].map((emoji, i) => (
                      <button 
                        key={i} 
                        onClick={() => logMetric('mood', i + 1)}
                        className="flex-1 h-10 rounded-lg bg-white border hover:border-brand-purple text-xl transition-all flex items-center justify-center"
                      >
                        {emoji}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center text-sm font-medium">
                    <span>Hydration</span>
                    <span className="text-brand-blue">8oz Glasses</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" className="w-full bg-white" onClick={() => logMetric('hydration', 1)}>
                      <Droplets className="w-4 h-4 mr-2 text-brand-blue" />
                      Add Glass
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Activity Chart Placeholder */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Pain Trend</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">Stable</div>
                <p className="text-xs text-muted-foreground">Average level 2.4 this week</p>
                <div className="mt-4 h-[60px] flex items-end gap-1">
                  {[4, 2, 5, 2, 3, 1, 2].map((v, i) => (
                    <div key={i} className="flex-1 bg-brand-red/20 rounded-t-sm" style={{ height: `${v * 10}%` }}></div>
                  ))}
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Hydration Goal</CardTitle>
                <Droplets className="h-4 w-4 text-brand-blue" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">6/10 Glasses</div>
                <p className="text-xs text-muted-foreground">Keep it up! 4 more to go.</p>
                <Progress value={60} className="mt-4 bg-slate-100 h-2" />
              </CardContent>
            </Card>
          </div>

          {/* Recent Logs */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Recent Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {logs.length === 0 ? (
                  <p className="text-center py-8 text-slate-400 text-sm">No entries yet. Start tracking above!</p>
                ) : (
                  logs.map((log) => (
                    <div key={log.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors border-b last:border-0 border-slate-100">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          log.type === 'pain' ? 'bg-red-50 text-red-500' : 
                          log.type === 'mood' ? 'bg-purple-50 text-purple-500' : 'bg-blue-50 text-blue-500'
                        }`}>
                          {log.type === 'pain' ? <Activity className="w-4 h-4" /> : 
                           log.type === 'mood' ? <Heart className="w-4 h-4" /> : <Droplets className="w-4 h-4" />}
                        </div>
                        <div>
                          <p className="text-sm font-medium capitalize">{log.type} Check-in</p>
                          <p className="text-xs text-slate-400">{new Date(log.timestamp).toLocaleString()}</p>
                        </div>
                      </div>
                      <div className="text-sm font-bold">
                        {log.type === 'hydration' ? `+1 glass` : `Lvl ${log.level}`}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Column: AI Insights & Reminders */}
        <div className="space-y-8">
          {/* AI Insights */}
          <Card className="border-brand-purple relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <BrainCircuit className="w-24 h-24 text-brand-purple" />
            </div>
            <CardHeader>
              <div className="flex items-center gap-2 mb-1">
                <div className="px-2 py-0.5 rounded-full bg-purple-100 text-[10px] font-bold text-brand-purple uppercase tracking-wider">AI Powered</div>
              </div>
              <CardTitle className="text-lg flex items-center gap-2">
                Health Suggestions
              </CardTitle>
              <CardDescription>Personalized tips based on your trends</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recommendations.length > 0 ? (
                recommendations.map((rec, i) => (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    key={i} 
                    className="p-4 rounded-xl bg-slate-50 border border-slate-100 group hover:shadow-md transition-all cursor-pointer"
                  >
                    <h4 className="font-bold text-sm mb-1 group-hover:text-brand-purple transition-colors">{rec.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{rec.description}</p>
                  </motion.div>
                ))
              ) : (
                <div className="text-center py-12 bg-slate-50 rounded-2xl border border-dashed flex flex-col items-center">
                  <Info className="w-8 h-8 text-slate-300 mb-2" />
                  <p className="text-xs text-slate-400 max-w-[150px]">Log more symptoms to get personalized AI wellness tips.</p>
                  <Button variant="link" className="text-brand-purple mt-2 text-xs" onClick={generateRecs}>Try Now</Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Daily Checklist */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Daily Reminders</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {[
                { title: 'Morning Medication', time: '08:00 AM', done: true },
                { title: 'Vitamin Supplements', time: '12:00 PM', done: false },
                { title: 'Stay Hydrated Check', time: '02:00 PM', done: false },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-slate-100">
                  <div className="flex items-center gap-3">
                    <div className={`w-5 h-5 rounded border-2 flex items-center justify-center ${item.done ? 'bg-brand-purple border-brand-purple' : 'border-slate-200'}`}>
                      {item.done && <Plus className="w-3 h-3 text-white rotate-45" />}
                    </div>
                    <div>
                      <p className={`text-sm font-medium ${item.done ? 'line-through text-slate-400' : ''}`}>{item.title}</p>
                      <p className="text-[10px] text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" /> {item.time}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400">
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
