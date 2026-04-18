import { useNavigate } from "react-router-dom";
import { useApp } from "@context/AppContext";

const doctors = [
  { emoji:"👩‍⚕️", name:"Dr. Sarah Ahmed", spec:"Clinical Psychologist", rating:"4.9", reviews:284, stars:"★★★★★", tags:["Anxiety","Trauma","CBT"], grad:"#b7dfbb,#4a7c59" },
  { emoji:"👨‍⚕️", name:"Dr. Omar Hassan",  spec:"CBT Therapist",        rating:"4.8", reviews:193, stars:"★★★★★", tags:["Depression","OCD","CBT"], grad:"#aacfe0,#5b9ab8" },
  { emoji:"👩‍⚕️", name:"Dr. Layla Nour",   spec:"Psychiatrist & Counselor", rating:"4.7", reviews:156, stars:"★★★★☆", tags:["PTSD","Grief","Medication"], grad:"#e8b5a7,#c4634a" },
  { emoji:"👨‍⚕️", name:"Dr. Karim Youssef",spec:"Anxiety & Depression",  rating:"5.0", reviews:211, stars:"★★★★★", tags:["Panic","Burnout","ACT"], grad:"#e8d2a0,#c9973a" },
];

const testimonials = [
  { quote:"I was hesitant at first, but MindCare made it so easy to find a therapist who truly understood me. Three months later, I feel like myself again.", name:"Nour Al-Rashid", sub:"Patient · Anxiety & Stress", emoji:"😊" },
  { quote:"As a doctor, the platform is seamless. I can focus on my patients without administrative headaches.", name:"Dr. Amira Khaled", sub:"Psychiatrist · Cairo", emoji:"👩‍⚕️" },
  { quote:"The AI assistant helped me through some really dark nights. It's not a replacement for therapy, but knowing support is always there means everything.", name:"Youssef M.", sub:"Patient · Depression", emoji:"🌱" },
];

export default function LandingPage() {
  const { openModal } = useApp();
  const navigate = useNavigate();

  return (
    <div style={{ display:"flex", flexDirection:"column" }}>
      {/* NAV */}
      <nav className="land-nav" id="land-nav">
        <div className="land-logo">
          <div className="land-mark">🧠</div>
          <div className="land-name">Mind<span>Care</span></div>
        </div>
        <div className="land-links">
          <a href="#feat">Features</a>
          <a href="#docs">Doctors</a>
          <a href="#roles">For You</a>
          <a href="#testi">Stories</a>
        </div>
        <div className="land-btns">
          <button className="btn btn-ghost" onClick={() => navigate('/login')}>Sign In</button>
          <button className="btn btn-dark"  onClick={() => navigate('/register')}>Get Started →</button>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-l">
          <div className="eyebrow">Mental Health Platform</div>
          <h1>Your mind deserves <em>real care</em></h1>
          <p className="hero-desc">Connect with licensed therapists, track your wellness journey, and access AI-powered support — all in one compassionate space.</p>
          <div className="hero-acts">
            <button className="btn btn-dark" onClick={() => navigate('/register')}>Start free today →</button>
            <button className="btn btn-ghost" onClick={() => navigate('/login')}>Doctor portal</button>
          </div>
          <div style={{ display:"flex", alignItems:"center", gap:".85rem" }}>
            <div style={{ display:"flex" }}>
              {["😊","🌿","💙","✨","🌸"].map((e,i) => (
                <span key={i} style={{ width:30, height:30, borderRadius:"50%", border:"2px solid var(--cream)", background:"var(--cream-d)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:".7rem", marginLeft: i ? -7 : 0 }}>{e}</span>
              ))}
            </div>
            <div style={{ fontSize:".79rem", color:"var(--muted)", lineHeight:1.45 }}>
              <strong style={{ color:"var(--dark)" }}>12,000+</strong> people on their healing journey
            </div>
          </div>
        </div>
        <div className="hero-r">
          {/* decorative rings */}
          <div style={{ position:"absolute", width:420, height:420, borderRadius:"50%", top:"50%", left:"50%", transform:"translate(-50%,-50%)", border:"1px dashed rgba(74,124,89,.18)", animation:"spin 28s linear infinite", pointerEvents:"none" }} />
          <div style={{ position:"absolute", width:520, height:520, borderRadius:"50%", top:"50%", left:"50%", transform:"translate(-50%,-50%)", border:"1px solid rgba(74,124,89,.06)", pointerEvents:"none" }} />
          {/* app card */}
          <div style={{ background:"var(--white)", borderRadius:"var(--r-xl)", padding:"1.6rem", width:295, boxShadow:"var(--sh-m), 0 0 0 1px rgba(0,0,0,.04)", position:"relative", zIndex:3 }}>
            <div style={{ display:"flex", alignItems:"center", gap:".85rem", marginBottom:"1.2rem", paddingBottom:"1rem", borderBottom:"1px solid var(--bd)" }}>
              <div style={{ width:38, height:38, borderRadius:"50%", background:"linear-gradient(135deg,var(--sage),var(--sky))", display:"flex", alignItems:"center", justifyContent:"center", fontSize:"1rem", position:"relative" }}>
                🤖
                <div style={{ position:"absolute", bottom:0, right:0, width:10, height:10, borderRadius:"50%", background:"#4ade80", border:"2px solid #fff" }} />
              </div>
              <div>
                <strong style={{ display:"block", fontSize:".84rem", fontWeight:700, color:"var(--dark)" }}>MindCare AI</strong>
                <span style={{ fontSize:".71rem", color:"var(--muted)" }}>Your wellness companion</span>
              </div>
            </div>
            <div style={{ display:"flex", flexDirection:"column", gap:".7rem", marginBottom:"1rem" }}>
              <div style={{ fontSize:".77rem", lineHeight:1.5, padding:".6rem .85rem", borderRadius:"3px 12px 12px 12px", background:"rgba(74,124,89,.08)", maxWidth:"88%", alignSelf:"flex-start" }}>Hi! How are you feeling today? 🌿</div>
              <div style={{ fontSize:".77rem", lineHeight:1.5, padding:".6rem .85rem", borderRadius:"12px 3px 12px 12px", background:"var(--dark)", color:"var(--cream)", maxWidth:"88%", alignSelf:"flex-end" }}>A bit anxious, honestly</div>
              <div style={{ fontSize:".77rem", lineHeight:1.5, padding:".6rem .85rem", borderRadius:"3px 12px 12px 12px", background:"rgba(74,124,89,.08)", maxWidth:"88%", alignSelf:"flex-start" }}>I hear you. Let's work through it together 💙</div>
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:".45rem", background:"rgba(0,0,0,.04)", borderRadius:99, padding:".4rem .4rem .4rem .85rem" }}>
              <input style={{ flex:1, background:"none", border:"none", outline:"none", fontSize:".76rem", fontFamily:"inherit", color:"var(--text)" }} placeholder="Type a message..." />
              <button style={{ width:28, height:28, borderRadius:"50%", background:"var(--sage)", border:"none", display:"flex", alignItems:"center", justifyContent:"center", fontSize:".7rem", color:"#fff", cursor:"pointer" }}>➤</button>
            </div>
          </div>
          {/* float cards */}
          <div style={{ position:"absolute", top:"4%", right:"-3%", minWidth:150, background:"var(--white)", borderRadius:"var(--r)", padding:".9rem 1.05rem", boxShadow:"var(--sh-m)", zIndex:4, animation:"fy 5s ease-in-out infinite" }}>
            <div style={{ fontSize:".66rem", color:"var(--muted)", marginBottom:".3rem" }}>Next session</div>
            <div style={{ fontSize:".85rem", fontWeight:700, color:"var(--dark)" }}>Dr. Sarah Ahmed</div>
            <div style={{ fontSize:".7rem", color:"var(--sage)" }}>Tomorrow, 3:00 PM</div>
          </div>
          <div style={{ position:"absolute", bottom:"7%", left:"-6%", minWidth:135, background:"var(--white)", borderRadius:"var(--r)", padding:".9rem 1.05rem", boxShadow:"var(--sh-m)", zIndex:4, animation:"fy 5s 2.5s ease-in-out infinite" }}>
            <div style={{ fontSize:".66rem", color:"var(--muted)", marginBottom:".3rem" }}>Satisfaction</div>
            <div style={{ fontFamily:"Fraunces, serif", fontSize:"1.45rem", fontWeight:700, color:"var(--dark)" }}>98<span style={{ color:"var(--sage)", fontStyle:"normal" }}>%</span></div>
            <p style={{ fontSize:".7rem", color:"var(--muted)", marginTop:".1rem" }}>Patient satisfaction</p>
          </div>
        </div>
      </section>

      {/* STRIP */}
      <div className="strip">
        {[["12K+","Active Patients"],["350+","Certified Doctors"],["98%","Satisfaction Rate"],["24/7","AI Support"]].map(([num,lbl]) => (
          <div key={lbl} className="strip-item">
            <span className="strip-num">{num.replace(/[K+%/]/g, m => `<em style="color:var(--sage-p);font-style:normal">${m}</em>`)}</span>
            <div className="strip-lbl">{lbl}</div>
          </div>
        ))}
      </div>

      {/* FEATURES */}
      <section className="feat-sec" id="feat">
        <div className="feat-layout">
          <div className="feat-sticky">
            <div className="sec-tag">Platform Features</div>
            <h2>Everything you need for <em style={{ color:"var(--sage)", fontStyle:"italic" }}>mental wellness</em></h2>
            <p>A comprehensive ecosystem designed around your healing journey — secure, compassionate, always available.</p>
            <button className="btn btn-dark" onClick={() => navigate('/register')}>Start free today →</button>
          </div>
          <div className="feat-list">
            {[
              ["🔐","rgba(74,124,89,.1)","Secure Registration & Login","Encrypted accounts for patients and doctors with full data privacy and multi-factor authentication."],
              ["👨‍⚕️","rgba(91,154,184,.1)","Doctor Profiles & Discovery","Browse certified specialists — expertise, ratings, and availability all in one place."],
              ["💬","rgba(196,99,74,.1)","Real-Time Chat & AI Support","Message your therapist or talk with our AI wellness assistant — available 24/7."],
              ["📋","rgba(34,197,94,.1)","Personalized Treatment Plans","Evidence-based plans tailored to your unique mental health needs and goals."],
              ["📅","rgba(201,151,58,.1)","Seamless Session Booking","Schedule video, voice, or in-person sessions in seconds with automatic reminders."],
              ["🗂️","rgba(168,85,247,.1)","Clinical Records & History","HIPAA-compliant storage of your health records for better continuity of care."],
            ].map(([icon,bg,title,desc]) => (
              <div key={title} className="fi">
                <div className="fi-ic" style={{ background:bg }}>{icon}</div>
                <div><h4>{title}</h4><p>{desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DOCTORS */}
      <section className="doc-sec" id="docs">
        <div className="sec-tag">Our Specialists</div>
        <h2>Meet our <em style={{ color:"var(--sky)", fontStyle:"italic" }}>expert doctors</em></h2>
        <p style={{ color:"var(--muted)", fontSize:".97rem", marginBottom:"2.5rem" }}>Board-certified mental health professionals ready to walk alongside you</p>
        <div className="doc-grid">
          {doctors.map(doc => (
            <div key={doc.name} className="dc">
              <div className="dc-top">
                <div className="dc-ava" style={{ background:`linear-gradient(135deg,${doc.grad})` }}>{doc.emoji}</div>
                <h4>{doc.name}</h4>
                <div className="dc-sp">{doc.spec}</div>
                <div className="dc-st"><span style={{ color:"#f59e0b" }}>{doc.stars}</span> {doc.rating} · {doc.reviews}</div>
                <div className="dc-tags">{doc.tags.map(t => <span key={t} className="dc-tag">{t}</span>)}</div>
              </div>
              <div className="dc-bot">
                <button className="dc-book" onClick={() => openModal('book')}>Book Session</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ROLES */}
      <section className="roles-sec" id="roles">
        <div className="sec-tag">User Roles</div>
        <h2>Designed for <em style={{ color:"var(--sage)", fontStyle:"italic" }}>everyone</em></h2>
        <p style={{ color:"var(--muted)", fontSize:".97rem", marginBottom:"2.5rem" }}>Tailored experiences for those seeking care and those providing it</p>
        <div className="roles-grid">
          <div className="role pat">
            <div className="role-chip">For Patients</div>
            <h3>Your complete mental health companion</h3>
            <p className="rd">Find the right therapist, track your progress, and access support whenever you need it.</p>
            <ul className="role-feats">
              {[["🔑","Secure registration & login"],["❓","Ask questions to specialists"],["👨‍⚕️","Browse doctor profiles & reviews"],["📋","Personalized treatment options"],["💬","Chat with doctor or AI assistant"],["📅","Book and manage therapy sessions"]].map(([e,t]) => (
                <li key={t}><span>{e}</span> {t}</li>
              ))}
            </ul>
            <button className="role-btn" onClick={() => navigate('/patient')}>Enter Patient Dashboard →</button>
          </div>
          <div className="role doc">
            <div className="role-chip">For Doctors</div>
            <h3>Professional tools for exceptional care</h3>
            <p className="rd">Manage your practice, connect with patients, and deliver evidence-based care.</p>
            <ul className="role-feats">
              {[["🔑","Register & access your portal"],["💡","Answer patient questions"],["📂","View complete patient history"],["📋","Manage treatment plans"],["💬","Chat directly with patients"],["📅","Manage your appointment calendar"]].map(([e,t]) => (
                <li key={t}><span>{e}</span> {t}</li>
              ))}
            </ul>
            <button className="role-btn" onClick={() => navigate('/doctor')}>Enter Doctor Dashboard →</button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="testi-sec" id="testi">
        <div className="sec-tag" style={{ background:"rgba(255,255,255,.15)", color:"var(--cream)" }}>Patient Stories</div>
        <h2 style={{ color:"var(--cream)", marginBottom:".3rem" }}>Real journeys, <em style={{ color:"rgba(250,247,242,.6)" }}>real healing</em></h2>
        <p style={{ fontSize:".97rem", color:"rgba(250,247,242,.6)", marginBottom:"2.5rem" }}>Thousands of people have found their path forward with MindCare</p>
        <div className="testi-grid">
          {testimonials.map(t => (
            <div key={t.name} className="tc">
              <p className="tq">"{t.quote}"</p>
              <div className="tc-aut">
                <div className="tc-av">{t.emoji}</div>
                <div>
                  <div className="tc-nm">{t.name}</div>
                  <div className="tc-sb">{t.sub}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta-sec">
        <div className="cta-in">
          <div className="sec-tag">Start Today</div>
          <h2>Begin your healing journey</h2>
          <p>Join thousands finding clarity, connection, and care — at their own pace, on their own terms.</p>
          <div className="cta-acts">
            <button className="btn btn-dark" onClick={() => navigate('/register')}>Create free account →</button>
            <button className="btn btn-ghost" onClick={() => navigate('/login')}>Join as a doctor</button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="foot-top">
          <div className="foot-brand">
            <div className="land-logo">
              <div className="land-mark">🧠</div>
              <div className="land-name" style={{ color:"var(--cream)" }}>Mind<span>Care</span></div>
            </div>
            <p className="foot-tag">Mental health support for everyone. Compassionate, secure, always available.</p>
          </div>
          <div className="foot-cols">
            {[
              ["Platform", ["Features","Doctors","Pricing","Security"]],
              ["For Patients", ["Find a Therapist","Book Session","Mood Tracker","AI Support"]],
              ["For Doctors", ["Join Network","Patient Tools","Scheduling","Resources"]],
              ["Company", ["About","Blog","Careers","Contact"]],
            ].map(([title, links]) => (
              <div key={title} className="fc-col">
                <h5>{title}</h5>
                <ul>{links.map(l => <li key={l}><a>{l}</a></li>)}</ul>
              </div>
            ))}
          </div>
        </div>
        <div className="foot-bot">
          <p>© 2025 MindCare. All rights reserved. Not a substitute for professional medical advice.</p>
          <div className="badges">
            <span className="badge">HIPAA</span>
            <span className="badge">SSL</span>
            <span className="badge">ISO 27001</span>
          </div>
        </div>
      </footer>

      <style>{`
        @keyframes spin { to { transform: translate(-50%,-50%) rotate(360deg); } }
        @keyframes fy { 0%,100%{transform:none} 50%{transform:translateY(-7px)} }
      `}</style>
    </div>
  );
}
