import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  BookOpen, 
  Lightbulb, 
  Stethoscope, 
  Dna, 
  Microscope,
  Info,
  ChevronRight,
  Droplet
} from 'lucide-react';
import { motion } from 'motion/react';

const About = () => {
  const sections = [
    {
      title: "What is Sickle Cell Disease?",
      icon: Dna,
      content: "Sickle cell disease (SCD) is a group of inherited red blood cell disorders. In SCD, the red blood cells become hard and sticky and look like a C-shaped farm tool called a “sickle.” The sickle cells die early, which causes a constant shortage of red blood cells.",
      color: "text-brand-purple bg-purple-50"
    },
    {
      title: "The Science: Genetics",
      icon: Microscope,
      content: "SCD is a genetic condition that is present at birth. It is inherited when a child receives two sickle cell genes—one from each parent. People with 'Sickle Cell Trait' carry one gene but usually don't have symptoms.",
      color: "text-brand-blue bg-blue-50"
    },
    {
      title: "Common Symptoms",
      icon: Stethoscope,
      content: "Symptoms can include severe pain (crises), anemia, frequent infections, and vision problems. The severity of symptoms varies widely from person to person.",
      color: "text-brand-red bg-red-50"
    },
    {
      title: "Prevention & Care",
      icon: Lightbulb,
      content: "While there is no universal cure, treatments like hydroxyurea and blood transfusions can manage symptoms. Emerging gene therapies offer hope for a curative future.",
      color: "text-amber-600 bg-amber-50"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      {/* Hero */}
      <section className="bg-white border-b py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="md:w-2/3">
              <div className="flex items-center gap-2 text-brand-purple font-bold mb-4 uppercase tracking-widest text-xs">
                <BookOpen className="w-4 h-4" />
                Education Center
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 font-display leading-tight">
                Understanding <span className="text-brand-purple">Sickle Cell</span> Disease.
              </h1>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                Knowledge is power. Learn about the biology, genetics, and management of SCD to better support yourself or your loved ones.
              </p>
              <div className="flex gap-4">
                <Button className="rounded-full bg-brand-purple hover:bg-purple-700 px-8">Download PDF Guide</Button>
                <Button variant="ghost" className="rounded-full text-brand-purple">Watch Intro Video</Button>
              </div>
            </div>
            <div className="md:w-1/3 flex justify-center">
              <div className="w-48 h-48 bg-purple-100 rounded-full flex items-center justify-center animate-bounce duration-[3000ms]">
                <Dna className="w-24 h-24 text-brand-purple" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {sections.map((section, i) => (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={i}
                className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100"
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${section.color}`}>
                  <section.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-4">{section.title}</h3>
                <p className="text-slate-600 leading-relaxed text-sm mb-6">{section.content}</p>
                <Button variant="link" className="p-0 text-brand-purple">
                  Learn more <ChevronRight className="ml-1 w-4 h-4" />
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Blood Science Section */}
      <section className="py-24 bg-slate-900 text-white rounded-t-[4rem]">
        <div className="container mx-auto px-4 max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full mb-12">
            <Droplet className="w-4 h-4 text-brand-red fill-current" />
            <span className="text-sm font-bold">The Power of Donation</span>
          </div>
          <h2 className="text-4xl font-bold mb-8 font-display">Why Transfusions Matter</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h4 className="text-brand-red text-3xl font-bold mb-2">35%</h4>
              <p className="text-sm text-slate-400">of SCD patients need regular blood transfusions every month.</p>
            </div>
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h4 className="text-brand-blue text-3xl font-bold mb-2">90%</h4>
              <p className="text-sm text-slate-400">efficiency in preventing painful crises via healthy blood cell infusion.</p>
            </div>
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
              <h4 className="text-purple-400 text-3xl font-bold mb-2">1 in 4</h4>
              <p className="text-sm text-slate-400">adults with SCD will experience severe anemia requiring emergency blood.</p>
            </div>
          </div>
          <Button size="lg" className="mt-16 rounded-full bg-brand-red hover:bg-red-700 px-12">Donate Today</Button>
        </div>
      </section>

      {/* FAQ Placeholder */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl font-bold mb-12 text-center">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {[
              "Is sickle cell contagious?",
              "Can I live a normal life with SCD?",
              "How is SCD diagnosed?",
              "What is the difference between trait and disease?"
            ].map((q, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 flex items-center justify-between cursor-pointer hover:border-brand-purple transition-all group">
                <span className="font-medium">{q}</span>
                <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-brand-purple" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
