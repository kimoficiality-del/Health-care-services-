import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { 
  Plus, 
  MessageCircle, 
  Heart, 
  Share2, 
  MoreHorizontal,
  User,
  Quote
} from 'lucide-react';
import { 
  collection, 
  query, 
  orderBy, 
  onSnapshot, 
  addDoc,
  updateDoc,
  doc
} from 'firebase/firestore';
import { db } from '@/src/lib/firebase';
import { useFirebase } from '@/src/components/FirebaseProvider';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'motion/react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const Stories = () => {
  const { user, profile } = useFirebase();
  const [stories, setStories] = useState<any[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [newStory, setNewStory] = useState({ title: '', content: '' });

  useEffect(() => {
    const q = query(collection(db, 'stories'), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setStories(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  const handleCreate = async () => {
    if (!user) return toast.error("Please sign in to share your story");
    if (!newStory.title || !newStory.content) return toast.error("Please fill all fields");

    try {
      await addDoc(collection(db, 'stories'), {
        authorId: user.uid,
        authorName: profile?.displayName || 'Anonymous Warrior',
        authorAvatar: profile?.avatarUrl || '',
        title: newStory.title,
        content: newStory.content,
        likes: 0,
        createdAt: new Date().toISOString()
      });
      setIsAdding(false);
      setNewStory({ title: '', content: '' });
      toast.success("Story shared with the community!");
    } catch (error) {
      toast.error("Failed to share story");
    }
  };

  const handleLike = async (storyId: string, currentLikes: number) => {
    try {
      await updateDoc(doc(db, 'stories', storyId), {
        likes: currentLikes + 1
      });
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-5xl">
        <header className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-bold font-display mb-4">Warrior Stories</h1>
            <p className="text-slate-600">Every testimony is a beacon of hope. Share your journey and inspire others in our global community.</p>
          </div>
          <Dialog open={isAdding} onOpenChange={setIsAdding}>
            <DialogTrigger asChild>
              <Button size="lg" className="rounded-full bg-brand-purple hover:bg-purple-700 h-14 px-8 shadow-lg shadow-purple-100">
                <Plus className="w-5 h-5 mr-2" /> Share Your Story
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[500px]">
              <DialogHeader>
                <DialogTitle>Share Your Journey</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Input 
                    placeholder="Story Title" 
                    value={newStory.title}
                    onChange={e => setNewStory(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>
                <div className="space-y-2">
                  <Textarea 
                    placeholder="What would you like to share? Your triumphs, challenges, or advice..." 
                    className="h-48 resize-none"
                    value={newStory.content}
                    onChange={e => setNewStory(prev => ({ ...prev, content: e.target.value }))}
                  />
                </div>
                <Button className="w-full bg-brand-purple hover:bg-purple-700" onClick={handleCreate}>
                  Post Story
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence>
            {stories.map((story, i) => (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                key={story.id}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 flex flex-col hover:shadow-xl hover:border-brand-purple/20 transition-all group"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10 border-2 border-brand-purple/10">
                      <AvatarImage src={story.authorAvatar} />
                      <AvatarFallback>{story.authorName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <h4 className="font-bold text-sm">{story.authorName}</h4>
                      <p className="text-[10px] text-slate-400 capitalize">Warrior</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" className="rounded-full text-slate-300">
                    <MoreHorizontal className="w-5 h-5" />
                  </Button>
                </div>

                <div className="relative mb-6">
                  <Quote className="absolute -top-4 -left-4 w-12 h-12 text-slate-50 opacity-50 -z-10 group-hover:text-brand-purple group-hover:opacity-10 transition-colors" />
                  <h3 className="text-xl font-bold mb-4 font-display">{story.title}</h3>
                  <p className="text-slate-600 text-sm italic leading-relaxed line-clamp-4">
                    "{story.content}"
                  </p>
                </div>

                <div className="mt-auto pt-6 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <button 
                      onClick={() => handleLike(story.id, story.likes)}
                      className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-brand-red transition-colors group/btn"
                    >
                      <Heart className={`w-4 h-4 ${story.likes > 0 ? 'fill-brand-red text-brand-red' : 'group-hover/btn:fill-brand-red'}`} />
                      {story.likes}
                    </button>
                    <button className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-brand-purple transition-colors">
                      <MessageCircle className="w-4 h-4" />
                      12
                    </button>
                  </div>
                  <button className="text-slate-300 hover:text-slate-600 transition-colors">
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {stories.length === 0 && (
          <div className="text-center py-24 bg-white rounded-[3rem] border border-dashed">
            <User className="w-16 h-16 text-slate-100 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-400">No stories yet.</h3>
            <p className="text-sm text-slate-300 mb-8">Be the first to share your journey.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Stories;
