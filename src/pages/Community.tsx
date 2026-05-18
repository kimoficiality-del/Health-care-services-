import React from 'react';
import { Button } from '@/components/ui/button';
import { MessageSquare, Users, Lock, ChevronRight, Hash, MessageCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';

const Community = () => {
  const groups = [
    { title: "General Discussion", desc: "Talk about anything related to daily life as a warrior.", members: 1200, icon: MessageSquare, color: "bg-blue-50 text-brand-blue" },
    { title: "Caregivers Corner", desc: "A safe space for those caring for SCD patients.", members: 450, icon: Heart, color: "bg-red-50 text-brand-red" },
    { title: "Youth Empowerment", desc: "Stories and advice for young warriors.", members: 320, icon: Sparkles, color: "bg-purple-50 text-brand-purple" },
    { title: "Medical Q&A", desc: "Verified doctors answering community questions.", members: 890, icon: Stethoscope, color: "bg-green-50 text-green-600" },
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-bold font-display mb-4">Warrior Community</h1>
          <p className="text-slate-500 max-w-xl mx-auto">Connect, discuss, and support each other in our moderated health-focused forums.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {groups.map((group, i) => (
            <Card key={i} className="group hover:shadow-xl transition-all border-slate-100">
              <CardHeader className="flex flex-row items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${group.color}`}>
                  <group.icon className="w-8 h-8" />
                </div>
                <div>
                  <CardTitle>{group.title}</CardTitle>
                  <CardDescription>{group.members} active members</CardDescription>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 mb-6">{group.desc}</p>
                <div className="flex gap-2">
                  <Button className="flex-1 bg-brand-purple">Enter Group</Button>
                  <Button variant="ghost" size="icon" className="rounded-full"><ChevronRight className="w-4 h-4" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-8 border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold">Recent Discussions</h2>
            <Button variant="outline" className="rounded-full">New Topic</Button>
          </div>
          <div className="space-y-4">
            {[
              { topic: "Exercise tips for avoiding crisis", author: "Sarah W.", replies: 24, time: "2h ago" },
              { topic: "Best hydration apps?", author: "Mike T.", replies: 15, time: "5h ago" },
              { topic: "Dealing with joint pain in winter", author: "Elena R.", replies: 42, time: "1d ago" },
            ].map((post, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl hover:bg-slate-50 transition-colors border-b last:border-0">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <Hash className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm hover:text-brand-purple cursor-pointer">{post.topic}</h4>
                    <p className="text-[10px] text-slate-400">Started by {post.author} • {post.time}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-center px-4">
                    <p className="text-xs font-bold">{post.replies}</p>
                    <p className="text-[10px] text-slate-400">replies</p>
                  </div>
                  <Button variant="ghost" size="icon"><MessageCircle className="w-4 h-4" /></Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Community;

import { Heart, Sparkles, Stethoscope } from 'lucide-react';
