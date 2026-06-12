"use client";

import { Tag, Clock, CheckCircle2, Ticket, Award } from "lucide-react";

interface Deal {
  id: string;
  shop_id?: string;
  brand_id?: string;
  scope: string; // "brand-wide", "city-wide", "single-branch"
  type: string;  // "Discount", "Flash Sale", "Loyalty", "Gift Card"
  title: string;
  description?: string;
  discount_value?: string;
  start_date?: string;
  end_date?: string;
  is_active: boolean;
}

export function DealCard({ deal }: { deal: Deal }) {
  
  const TypeIcon = () => {
     switch(deal.type) {
        case "Flash Sale": return <Clock className="w-5 h-5 text-[#FF3E00]" />;
        case "Loyalty": return <Award className="w-5 h-5 text-purple-400" />;
        case "Gift Card": return <Ticket className="w-5 h-5 text-emerald-400" />;
        default: return <Tag className="w-5 h-5 text-[#00D4FF]" />;
     }
  }

  return (
    <div className={`relative overflow-hidden group rounded-3xl p-6 transition-all ${
       deal.type === 'Flash Sale' ? 'bg-[#FF3E00]/5 border-[#FF3E00]/20' : 
       deal.type === 'Loyalty' ? 'bg-purple-900/10 border-purple-500/20' :
       'bg-white/[0.02] border-white/5 hover:border-white/20'
    } border`}>
      
      { deal.type === 'Flash Sale' && (
         <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF3E00]/10 blur-3xl rounded-full"></div>
      )}

      <div className="flex justify-between items-start mb-4 relative z-10">
         <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
               <TypeIcon />
            </div>
            <div>
               <h3 className="font-bold text-white text-xl leading-tight">{deal.title}</h3>
               <span className="text-sm font-semibold capitalize bg-white/10 px-2 py-0.5 rounded-md mt-1 inline-block text-white/80">
                 {deal.type}
               </span>
            </div>
         </div>
      </div>

      {deal.description && <p className="text-white/60 text-sm mb-4 line-clamp-2 relative z-10">{deal.description}</p>}
      
      <div className="flex items-center justify-between border-t border-white/5 pt-4 mt-auto relative z-10">
        <div className="flex flex-col">
           <span className="text-xs text-white/40 uppercase font-bold tracking-wider mb-1">Scope</span>
           <span className="text-sm text-white/80 font-medium flex items-center gap-1">
             <CheckCircle2 className="w-3 h-3 text-emerald-400" />
             {deal.scope.split('-').join(' ')}
           </span>
        </div>
        
        {deal.discount_value && (
          <div className="bg-white text-black font-black text-lg px-4 py-2 rounded-xl">
             {deal.discount_value}
          </div>
        )}
      </div>

    </div>
  );
}
