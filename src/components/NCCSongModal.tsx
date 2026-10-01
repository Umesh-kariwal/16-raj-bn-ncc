import React from 'react';
import { X, Music, Volume2, Shield } from 'lucide-react';

interface NCCSongModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NCCSongModal: React.FC<NCCSongModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-2xl rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-red-950 via-slate-900 to-sky-950 p-4 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-red-900/60 text-amber-400 rounded-lg border border-red-700">
              <Music className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-serif">Official NCC Song</h3>
              <p className="text-xs text-amber-400 font-serif italic">Hum Sab Bharatiya Hain (हम सब भारतीय हैं)</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-slate-200 text-sm">
          
          {/* Audio Player */}
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center space-x-1 font-semibold text-amber-400">
                <Volume2 className="w-4 h-4 mr-1 text-sky-400" />
                <span>NCC ANTHEM AUDIO</span>
              </span>
              <span>Official Track</span>
            </div>
            <audio 
              controls 
              className="w-full h-10 rounded shadow focus:outline-none"
              preload="metadata"
            >
              <source src="https://indiancc.nic.in/wp-content/uploads/2021/08/NCC-Song.mp3" type="audio/mpeg" />
              Your browser does not support the audio element.
            </audio>
            <p className="text-[11px] text-slate-400 italic">
              Note: Media streamed from official DGNCC repository.
            </p>
          </div>

          {/* Hindi Lyrics */}
          <div className="space-y-3 bg-slate-950/60 p-4 rounded-lg border border-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 font-serif border-b border-slate-800 pb-1">
              हिंदी रचना (Lyrics in Hindi)
            </h4>
            <div className="font-serif leading-relaxed text-slate-100 text-center space-y-2 py-2">
              <p className="font-bold text-amber-300">हम सब भारतीय हैं, हम सब भारतीय हैं।</p>
              <p>अपनी मंज़िल एक है, हा हा हा एक है, हो हो हो एक है।</p>
              <p>हम सब भारतीय हैं।</p>
              <p className="pt-2">कश्मीर की धरती रानी है, सरताज हिमालय है,</p>
              <p>सदियों से हमने इसको अपने ख़ून से पाला है।</p>
              <p>देश की रक्षा की ख़ातिर हम शमशीर उठा लेंगे,</p>
              <p>हम शमशीर उठा लेंगे।</p>
              <p className="pt-2">बिखरे बिखरे तारे हैं हम, लेकिन झिलमिल एक हैं,</p>
              <p>अपनी मंज़िल एक है, हा हा हा एक है, हो हो हो एक है।</p>
              <p className="font-bold text-amber-300 pt-2">मंदिर, मस्जिद, गिरजाघर ने बाँटा है भगवान को,</p>
              <p>लेकिन हम सब एक हैं, एकता ही पहचान हमारी।</p>
            </div>
          </div>

          {/* English Transliteration */}
          <div className="space-y-3 bg-slate-950/60 p-4 rounded-lg border border-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-sky-400 font-serif border-b border-slate-800 pb-1">
              English Transliteration
            </h4>
            <div className="font-serif leading-relaxed text-slate-300 text-center space-y-1.5 py-1 text-xs">
              <p className="font-semibold text-white">Hum Sab Bharatiya Hain, Hum Sab Bharatiya Hain</p>
              <p>Apni Manzil Ek Hai, Ha Ha Ha Ek Hai, Ho Ho Ho Ek Hai.</p>
              <p>Kashmir Ki Dharti Rani Hai, Sartaj Himalaya Hai,</p>
              <p>Sadiyon Se Humne Isko Apne Khoon Se Pala Hai.</p>
              <p>Desh Ki Raksha Ki Khatir Hum Shamsheer Utha Lenge!</p>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="bg-slate-950 p-4 border-t border-slate-800 flex justify-end">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-lg transition-colors"
          >
            Close Window
          </button>
        </div>
      </div>
    </div>
  );
};
