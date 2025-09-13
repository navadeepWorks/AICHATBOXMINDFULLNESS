import React, { useState } from 'react';

// Mindful Companion UI - modern, mobile-first, desktop-responsive

export default function MindfulCompanionUI() {
  const [screen, setScreen] = useState('onboarding'); // 'onboarding' | 'chat' | 'mood' | 'history' | 'profile'
  const [messages, setMessages] = useState([
    { id: 1, role: 'bot', text: "Hi! I'm Mindful Companion. I’m here to listen and support you. I'm not a therapist, but I can help you reflect." }
  ]);
  const [input, setInput] = useState('');
  const [mood, setMood] = useState(3); // 1..5
  const [name, setName] = useState('Alex');
  const [showTyping, setShowTyping] = useState(false);
  const [conversations, setConversations] = useState([]);

  const moodEmojis = ['😔','😕','😐','🙂','😊'];

  // Send a user message and simulate bot reply
  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = { id: Date.now(), role: 'user', text: input.trim() };
    setMessages(m => [...m, userMsg]);
    setInput('');

    setShowTyping(true);
    setTimeout(() => {
      setShowTyping(false);
      const reply = { id: Date.now() + 1, role: 'bot', text: "I hear you… can you tell me a bit more?" };
      setMessages(m => [...m, reply]);
    }, 800);
  };

  // Start a new chat
  const startNewChat = () => {
    if (messages.length > 0) {
      const gist = messages.filter(x => x.role==='user').slice(0,2).map(x => x.text).join(' — ');
      setConversations(c => [{ id: Date.now(), title: (gist || 'Quick chat').slice(0,40), timestamp: new Date().toLocaleString(), messages }, ...c]);
    }
    setMessages([]);
    setScreen('chat');
  };

  const openConversation = (conv) => {
    setMessages(conv.messages);
    setScreen('chat');
  };

  const Avatar = ({ size = 40 }) => (
    <div className={`flex items-center justify-center rounded-full bg-gradient-to-br from-green-100 to-blue-50`} style={{width:size, height:size}}>
      <svg width={size*0.5} height={size*0.5} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="8" r="3" stroke="#2b6cb0" strokeWidth="1.2" fill="#fff" />
        <path d="M4 20c1.5-4 6-6 8-6s6.5 2 8 6" stroke="#225e8a" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
      </svg>
    </div>
  );

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans">
      {/* Header */}
      <header className="bg-gradient-to-r from-green-50 to-blue-50 border-b border-neutral-200 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Avatar size={46} />
          <div>
            <h1 className="text-lg font-semibold">Mindful Companion</h1>
            <p className="text-sm text-neutral-600">A calm, confidential space to reflect.</p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={()=>setScreen('mood')} className="px-3 py-2 rounded-lg bg-white shadow-sm hover:shadow-md text-sm">Mood Check</button>
          <button onClick={()=>setScreen('history')} className="px-3 py-2 rounded-lg bg-white shadow-sm hover:shadow-md text-sm">History</button>
          <button onClick={()=>startNewChat()} className="px-3 py-2 rounded-lg bg-blue-600 text-white text-sm hover:bg-blue-700">New Chat</button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Sidebar */}
        <aside className="md:col-span-1 bg-white rounded-xl p-4 shadow-sm sticky top-6 h-fit">
          <div className="flex items-center gap-3">
            <Avatar size={56} />
            <div>
              <div className="text-sm text-neutral-600">Signed in as</div>
              <div className="font-medium">{name}</div>
            </div>
          </div>

          {/* Mood */}
          <div className="mt-4">
            <label className="text-sm text-neutral-600">How are you feeling?</label>
            <div className="flex items-center gap-2 mt-2">
              {moodEmojis.map((e, i) => (
                <button key={i} onClick={()=>setMood(i+1)} className={`w-10 h-10 rounded-full text-lg ${mood===i+1 ? 'ring-2 ring-blue-300 scale-105':'opacity-80 hover:scale-105'}`} aria-label={`mood ${i+1}`}>{e}</button>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mt-4 border-t pt-4 space-y-2">
            <button onClick={()=>setScreen('chat')} className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-50">💬 Open Chat</button>
            <button onClick={()=>startNewChat()} className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-50">➕ New Chat</button>
            <button onClick={()=>setScreen('history')} className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-50">📜 Conversation History</button>
            <button onClick={()=>setScreen('mood')} className="w-full text-left px-3 py-2 rounded-lg hover:bg-neutral-50">📝 Daily Journal</button>
          </div>

          <div className="mt-4 text-xs text-neutral-500">
            <strong>Disclaimer:</strong> I’m not a therapist, but I’m here to listen.
          </div>
        </aside>

        {/* Chat / Main Content */}
        <section className="md:col-span-2 bg-white rounded-xl p-4 shadow-sm flex flex-col min-h-[60vh]">
          {/* Onboarding */}
          {screen==='onboarding' && (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center p-6">
              <h2 className="text-2xl font-semibold">Welcome to Mindful Companion</h2>
              <p className="text-neutral-600 max-w-xl">This space is for you — a calm, confidential place to reflect. You can check in with your mood, write a journal entry, or just chat.</p>
              <div className="flex gap-3">
                <button onClick={()=>setScreen('chat')} className="px-4 py-2 bg-blue-600 text-white rounded-lg shadow-sm">Start Chat</button>
                <button onClick={()=>setScreen('mood')} className="px-4 py-2 bg-white border rounded-lg">Mood Check</button>
              </div>
            </div>
          )}

          {/* Chat */}
          {screen==='chat' && (
            <div className="flex-1 flex flex-col">
              <div className="flex-1 overflow-auto p-2 space-y-3">
                {messages.length===0 && <div className="text-center text-neutral-500 mt-8">No messages yet. Say hi 👋</div>}
                {messages.map(m => (
                  <div key={m.id} className={`max-w-[85%] ${m.role==='user' ? 'ml-auto text-right':'mr-auto text-left'}`}>
                    <div className={`${m.role==='user' ? 'bg-blue-600 text-white' : 'bg-green-50 text-neutral-900'} inline-block rounded-2xl p-3 shadow-sm transition-all`}>
                      {m.role==='bot' && (
                        <div className="flex items-start gap-2">
                          <div className="w-8 h-8 rounded-full bg-white p-1">
                            <Avatar size={28} />
                          </div>
                          <div className="text-sm">{m.text}</div>
                        </div>
                      )}
                      {m.role==='user' && <div className="text-sm">{m.text}</div>}
                    </div>
                  </div>
                ))}
                {showTyping && (
                  <div className="mr-auto text-left">
                    <div className="bg-green-50 inline-block rounded-2xl p-3 shadow-sm text-sm text-neutral-700">
                      Companion is thinking<span className="ml-2">...</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Quick replies */}
              <div className="mt-3 flex gap-2 flex-wrap">
                {['Exam stress','Social anxiety','Procrastination'].map(q => (
                  <button key={q} onClick={()=>setInput(q)} className="px-3 py-2 rounded-full bg-neutral-100 text-sm hover:bg-neutral-200">{q}</button>
                ))}
              </div>

              {/* Input */}
              <div className="mt-3 pt-3 border-t flex items-center gap-3">
                <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==='Enter') sendMessage()}} placeholder="Share what's on your mind..." className="flex-1 px-4 py-3 rounded-full border focus:outline-none focus:ring-2 focus:ring-blue-200"/>
                <button onClick={sendMessage} className="px-4 py-2 rounded-full bg-blue-600 text-white">Send</button>
              </div>
            </div>
          )}

          {/* Mood Check */}
          {screen==='mood' && (
            <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center p-6">
              <h2 className="text-2xl font-semibold">Mood Check-in</h2>
              <p className="text-neutral-600">How are you feeling today?</p>
              <div className="flex items-center gap-2 mt-2">
                {moodEmojis.map((e,i)=>(
                  <button key={i} onClick={()=>setMood(i+1)} className={`w-14 h-14 rounded-full text-3xl ${mood===i+1?'ring-2 ring-blue-300':'opacity-80 hover:scale-105'}`}>{e}</button>
                ))}
              </div>
            </div>
          )}

          {/* Conversation History */}
          {screen==='history' && (
            <div className="flex-1 flex flex-col gap-3 overflow-auto">
              {conversations.length===0 && <div className="text-center text-neutral-500 mt-8">No past conversations.</div>}
              {conversations.map(c => (
                <button key={c.id} onClick={()=>openConversation(c)} className="w-full text-left p-3 rounded-xl bg-neutral-50 hover:bg-neutral-100 shadow-sm flex justify-between">
                  <span>{c.title}</span>
                  <span className="text-xs text-neutral-400">{c.timestamp}</span>
                </button>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
