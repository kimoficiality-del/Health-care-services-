import React from 'react';
import { Button } from '@/components/ui/button';
import { 
  ShieldAlert, 
  Phone, 
  MapPin, 
  Activity, 
  Info, 
  Droplets,
  Thermometer,
  Clock,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const Emergency = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header Alert */}
        <div className="bg-brand-red text-white p-8 rounded-3xl mb-12 shadow-xl shadow-red-100 flex flex-col md:flex-row items-center gap-8 border-b-4 border-red-700">
          <div className="bg-white/20 p-4 rounded-2xl">
            <ShieldAlert className="w-16 h-16" />
          </div>
          <div>
            <h1 className="text-3xl font-bold font-display mb-2">Emergency Resource Center</h1>
            <p className="text-red-50 text-lg">
              Critical information for managing sickle cell crises and medical emergencies.
            </p>
          </div>
        </div>

        {/* Quick Contacts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <Card className="border-red-100 shadow-lg shadow-red-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <Phone className="w-5 h-5 text-brand-red" />
                Emergency Hotline
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-brand-red to-orange-600 mb-4 tracking-tighter">
                CALL 911 (OR LOCAL)
              </p>
              <Button className="w-full bg-brand-red hover:bg-red-700">
                <Phone className="w-4 h-4 mr-2" /> Call Now
              </Button>
            </CardContent>
          </Card>
          <Card className="border-blue-100 shadow-lg shadow-blue-50">
            <CardHeader className="pb-2">
              <CardTitle className="text-lg flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-blue" />
                Nearest Hematologist
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-slate-600 text-sm mb-4">Find specialized sickle cell care centers and emergency departments in your area.</p>
              <Button variant="outline" className="w-full border-brand-blue text-brand-blue hover:bg-blue-50">
                <MapPin className="w-4 h-4 mr-2" /> Hospital Locator
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* When to go to the ER */}
        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <Activity className="w-6 h-6 text-brand-red" />
          When to seek Emergency Care
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
          {[
            { title: 'Severe Pain', desc: 'Uncontrolled with home medication' },
            { title: 'High Fever', desc: 'Temperature over 101°F (38.3°C)' },
            { title: 'Chest Pain', desc: 'Or difficulty breathing' },
            { title: 'Sudden Weakness', desc: 'Numbness or persistent headache' },
            { title: 'Vision Changes', desc: 'Sudden blurring or loss of vision' },
            { title: 'Severe Swelling', desc: 'Especially in hands or feet (Dactylitis)' },
          ].map((item, i) => (
            <div key={i} className="flex gap-4 p-4 bg-white rounded-2xl border border-slate-100 shadow-sm">
              <div className="bg-red-50 w-2 h-auto rounded-full flex-shrink-0"></div>
              <div>
                <h3 className="font-bold text-sm">{item.title}</h3>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Crisis Management Protocol */}
        <div className="bg-white rounded-3xl shadow-sm border p-8 mb-12">
          <h2 className="text-2xl font-bold mb-8 flex items-center gap-2">
            <Info className="w-6 h-6 text-brand-blue" />
            Vaso-Occlusive Crisis (VOC) Protocol
          </h2>
          <Accordion type="single" collapsible className="w-full">
            <AccordionItem value="item-1">
              <AccordionTrigger className="text-left font-bold hover:text-brand-purple">
                Step 1: Hydration First
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed space-y-2">
                <div className="flex items-center gap-2 text-brand-blue font-medium mb-2">
                  <Droplets className="w-4 h-4" /> Recommended: 2-3 liters for adults
                </div>
                Drink plenty of water and clear fluids at the onset of pain. Dehydration is a primary trigger for sickle cell crises.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger className="text-left font-bold hover:text-brand-purple">
                Step 2: Temperature Control
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed">
                Stay warm but avoid excessive heat. Use warm compresses (not hot) on painful areas. Cold temperatures can trigger sickling and worsen pain.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger className="text-left font-bold hover:text-brand-purple">
                Step 3: Pain Management (Home Care)
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed">
                Follow your doctor-approved pain management plan. Use prescribed analgesics as directed. Record the time and dosage in your health journal.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-4">
              <AccordionTrigger className="text-left font-bold hover:text-brand-purple">
                Step 4: Monitoring Symptoms
              </AccordionTrigger>
              <AccordionContent className="text-slate-600 leading-relaxed">
                Watch for "Danger Signs" such as difficulty speaking, sudden chest pain, or jaundice. If pain persists or intensifies after 2 hours of home treatment, proceed to the emergency department.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>

        {/* Helpful Resources */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold">Recommended Resources</h2>
          {[
            { title: 'SCD Association of America', url: 'https://www.sicklecelldisease.org' },
            { title: 'CDC Sickle Cell Information', url: 'https://www.cdc.gov/ncbddd/sicklecell' },
            { title: 'NIH Research Updates', url: 'https://www.nhlbi.nih.gov' },
          ].map((link, i) => (
            <a 
              key={i} 
              href={link.url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-white rounded-2xl border border-slate-100 hover:border-brand-purple hover:shadow-md transition-all group"
            >
              <span className="font-medium text-slate-700 group-hover:text-brand-purple transition-colors">{link.title}</span>
              <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-brand-purple" />
            </a>
          ))}
        </div>

        {/* Disclaimer */}
        <p className="mt-12 text-[10px] text-slate-400 text-center uppercase tracking-widest leading-loose">
          Medical Disclaimer: This information is for educational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
        </p>
      </div>
    </div>
  );
};

export default Emergency;
