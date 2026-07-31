class Component extends DCLogic {
  state = { screen: 'home', homeView: 'list', heatOn: true, selScreen: null, product: 'Parrot',
    notifLayout: 'a', impactIndex: 0, inboxTab: 'reply', selectedId: null, draft: '', threads: this._seedThreads(),
    agentsList: this._seedAgents(), modal: null,
    mStep: 1, mName: '', mTrigger: 'product', mDesc: '', mDate: '', mSubject: '', mBody: '',
    cpInput: '', cpMsgs: [], cpPreview: null };
  componentDidMount(){ this._icons(); }
  componentDidUpdate(){ this._icons(); }
  _icons(){ try { if (window.lucide) window.lucide.createIcons(); } catch(e){} }
  go(s){ this.setState({ screen: s }); const m=document.querySelector('main'); if(m) m.scrollTop=0; }

  // ---------- design tokens (mirror of app.css) ----------
  static get T(){ return {
    brand:'#2C58F6', brand600:'#1E42D6', brand50:'#EEF3FF', brand100:'#DCE5FF',
    ok:'#0E9F6E', okBg:'#E6F7F0', warn:'#C77700', warnBg:'#FDF3E2', bad:'#DC2B3E', badBg:'#FDECEE',
    violet:'#7048E8', teal:'#0E9F8E', amber:'#C77700',
    ink:'#0F1524', fg2:'#414C61', fg3:'#6C778C', fg4:'#98A2B3', fg5:'#B6BECC',
    line:'rgba(14,22,45,0.08)', surface3:'#F4F6FA',
  }; }
  get T(){ return Component.T; }
  _stagger(i){ return { animationDelay: (0.04 + i * 0.035).toFixed(3) + 's' }; }

  _nav(){ return [
    { id:'home', label:'Home', icon:'layout-grid' },
    { id:'users', label:'Users', icon:'users' },
    { id:'agents', label:'Agents', icon:'sparkles' },
    { id:'notifications', label:'Notifications', icon:'bell' },
    { id:'inbox', label:'Inbox', icon:'inbox' },
    { id:'followups', label:'Follow ups', icon:'corner-up-left' },
    { id:'aichat', label:'AI chat', icon:'message-square' },
  ]; }

  // ---------- Product Map ----------
  _screens(){ return [
    { id:'login', name:'Login', kind:'auth', type:'Entry', accent:'#2C58F6', hits:'18.2k', drop:6, power:'2.1k', convos:11,
      heat:[{x:50,y:71,r:40,i:0.85},{x:50,y:45,r:24,i:0.4}] },
    { id:'onboarding', name:'Onboarding', kind:'steps', type:'Flow', accent:'#7048E8', hits:'15.7k', drop:19, power:'1.8k', convos:36,
      heat:[{x:70,y:82,r:34,i:0.8},{x:35,y:34,r:26,i:0.45}] },
    { id:'feed', name:'Home Feed', kind:'feed', type:'Screen', accent:'#0E9F8E', hits:'13.9k', drop:9, power:'3.2k', convos:52,
      heat:[{x:50,y:28,r:30,i:0.7},{x:50,y:64,r:26,i:0.5}] },
    { id:'video', name:'Video Feed', kind:'video', type:'Screen', accent:'#E0397C', hits:'11.4k', drop:11, power:'2.9k', convos:44,
      heat:[{x:88,y:46,r:26,i:0.9},{x:40,y:74,r:24,i:0.4}] },
    { id:'create', name:'Create Post', kind:'create', type:'Action', accent:'#C77700', hits:'6.8k', drop:24, power:'1.2k', convos:29,
      heat:[{x:50,y:86,r:34,i:0.9},{x:50,y:30,r:24,i:0.4}] },
    { id:'profile', name:'Profile', kind:'profile', type:'Screen', accent:'#2C58F6', hits:'9.1k', drop:8, power:'2.4k', convos:18,
      heat:[{x:50,y:14,r:24,i:0.6},{x:70,y:66,r:26,i:0.45}] },
    { id:'paywall', name:'Upgrade', kind:'paywall', type:'Paywall', accent:'#0E9F8E', hits:'4.2k', drop:41, power:'640', convos:47,
      heat:[{x:50,y:70,r:40,i:0.95},{x:50,y:20,r:26,i:0.55}] },
    { id:'settings', name:'Settings', kind:'settings', type:'Screen', accent:'#6C778C', hits:'5.5k', drop:5, power:'1.0k', convos:9,
      heat:[{x:50,y:40,r:26,i:0.5}] },
  ]; }

  _wire(kind, accent){ const g1='#EDF0F6', g2='#DFE4EE', g3='#F3F5FA';
    const M = {
      auth:[{t:19,l:37,w:26,h:12,r:9,c:accent},{t:39,l:16,w:68,h:8,r:5,c:g2},{t:51,l:16,w:68,h:8,r:5,c:g2},{t:66,l:16,w:68,h:10,r:7,c:accent},{t:82,l:32,w:36,h:4,r:3,c:g1}],
      steps:[{t:10,l:16,w:44,h:5,r:3,c:accent},{t:10,l:64,w:20,h:5,r:3,c:g2},{t:26,l:16,w:68,h:7,r:5,c:g1},{t:38,l:16,w:52,h:7,r:5,c:g1},{t:50,l:16,w:60,h:7,r:5,c:g1},{t:79,l:52,w:32,h:9,r:7,c:accent}],
      feed:[{t:6,l:6,w:60,h:8,r:5,c:g2},{t:6,l:78,w:16,h:8,r:20,c:g1},{t:19,l:6,w:88,h:17,r:8,c:g1},{t:40,l:6,w:88,h:17,r:8,c:g1},{t:61,l:6,w:88,h:17,r:8,c:g1},{t:88,l:6,w:88,h:8,r:6,c:g2}],
      video:[{t:4,l:6,w:88,h:82,r:10,c:g2},{t:40,l:85,w:9,h:9,r:20,c:'#FFFFFF'},{t:53,l:85,w:9,h:9,r:20,c:'#FFFFFF'},{t:66,l:85,w:9,h:9,r:20,c:'#FFFFFF'},{t:74,l:10,w:46,h:5,r:3,c:'#FFFFFF'},{t:82,l:10,w:34,h:4,r:3,c:'#F3F4F6'}],
      create:[{t:6,l:6,w:88,h:48,r:9,c:g1},{t:60,l:8,w:14,h:10,r:7,c:g2},{t:60,l:26,w:14,h:10,r:7,c:g2},{t:60,l:44,w:14,h:10,r:7,c:g2},{t:82,l:30,w:40,h:10,r:7,c:accent}],
      profile:[{t:8,l:39,w:22,h:15,r:40,c:g2},{t:26,l:34,w:32,h:5,r:3,c:g1},{t:34,l:40,w:20,h:4,r:3,c:g3},{t:46,l:6,w:27,h:20,r:7,c:g1},{t:46,l:37,w:27,h:20,r:7,c:g1},{t:46,l:68,w:26,h:20,r:7,c:g1},{t:70,l:6,w:27,h:20,r:7,c:g1},{t:70,l:37,w:27,h:20,r:7,c:g1},{t:70,l:68,w:26,h:20,r:7,c:g1}],
      paywall:[{t:8,l:22,w:56,h:20,r:12,c:accent},{t:33,l:24,w:52,h:6,r:4,c:g1},{t:44,l:34,w:32,h:11,r:7,c:g2},{t:60,l:16,w:68,h:10,r:7,c:accent},{t:76,l:28,w:44,h:4,r:3,c:g3}],
      settings:[{t:8,l:8,w:40,h:6,r:4,c:g2},{t:22,l:6,w:88,h:11,r:7,c:g1},{t:37,l:6,w:88,h:11,r:7,c:g1},{t:52,l:6,w:88,h:11,r:7,c:g1},{t:67,l:6,w:88,h:11,r:7,c:g1},{t:82,l:6,w:88,h:11,r:7,c:g1}],
    };
    return (M[kind] || M.feed).map(b => ({ style:{ position:'absolute', top:b.t+'%', left:b.l+'%', width:b.w+'%', height:b.h+'%', borderRadius:(b.r||4)+'px', background:b.c } }));
  }

  _heatCss(blobs){ return blobs.map(b =>
    'radial-gradient(circle at '+b.x+'% '+b.y+'%, rgba(255,38,74,'+b.i+') 0%, rgba(255,132,0,'+(b.i*0.5).toFixed(2)+') '+Math.round(b.r*0.5)+'%, rgba(255,214,64,0) '+b.r+'%)'
  ).join(', '); }

  _dropColor(d){ const T = this.T;
    if (d >= 25) return { c:T.bad, b:T.badBg };
    if (d >= 12) return { c:T.warn, b:T.warnBg };
    return { c:T.ok, b:T.okBg }; }

  _screenAgents(id){ const m = {
      login:[['Welcome Agent','party-popper','#2C58F6']], onboarding:[['Welcome Agent','party-popper','#2C58F6'],['Feedback Agent','message-circle','#7048E8']],
      feed:[['Feedback Agent','message-circle','#7048E8']], video:[['Feedback Agent','message-circle','#7048E8']],
      create:[['Feedback Agent','message-circle','#7048E8'],['Retention Agent','shield-check','#DC2B3E']],
      profile:[['Retention Agent','shield-check','#DC2B3E']], paywall:[['Upgrade Agent','trending-up','#0E9F8E'],['Retention Agent','shield-check','#DC2B3E']],
      settings:[] };
    return (m[id] || []).map(a => ({ name:a[0], icon:a[1], color:a[2] })); }

  _screenConvos(id){ const m = {
      onboarding:[
        { ini:'JR', av:'#7048E8', name:'Jordan R.', tag:'Confusion', tc:'#C77700', tb:'#FDF3E2', quote:'I got stuck on the "connect your accounts" step — wasn\u2019t sure what it was for so I bailed.' },
        { ini:'M? ', av:'#0E9F8E', name:'Mina O.', tag:'Feature request', tc:'#2C58F6', tb:'#EEF3FF', quote:'Would love a skip button on onboarding, I just wanted to look around first.' },
        { ini:'TS', av:'#DC2B3E', name:'Theo S.', tag:'Praise', tc:'#0E9F6E', tb:'#E6F7F0', quote:'Setup was quick once I understood it — the sample content helped a lot.' } ],
      create:[
        { ini:'AL', av:'#C77700', name:'Aria L.', tag:'Friction', tc:'#DC2B3E', tb:'#FDECEE', quote:'Uploading a video took forever and it failed twice before it posted.' },
        { ini:'KP', av:'#2C58F6', name:'Kian P.', tag:'Feature request', tc:'#2C58F6', tb:'#EEF3FF', quote:'Please add drafts — I lost a whole post when I switched tabs.' },
        { ini:'RN', av:'#7048E8', name:'Remy N.', tag:'Confusion', tc:'#C77700', tb:'#FDF3E2', quote:'Couldn\u2019t find where to add a cover image, gave up and posted without.' } ],
      paywall:[
        { ini:'DV', av:'#0E9F8E', name:'Dravya M.', tag:'Price', tc:'#DC2B3E', tb:'#FDECEE', quote:'The jump to Pro felt steep for a solo creator. A mid tier would\u2019ve converted me.' },
        { ini:'SB', av:'#2C58F6', name:'Sana B.', tag:'Objection', tc:'#C77700', tb:'#FDF3E2', quote:'I wanted to try the Pro filters before paying — no trial made me hesitate.' },
        { ini:'LF', av:'#7048E8', name:'Leo F.', tag:'Intent', tc:'#0E9F6E', tb:'#E6F7F0', quote:'Ready to upgrade if annual billing gets a discount — ping me.' } ],
    };
    return m[id] || [
      { ini:'AM', av:'#2C58F6', name:'Amir K.', tag:'Praise', tc:'#0E9F6E', tb:'#E6F7F0', quote:'This screen is smooth — exactly what I expected, no notes.' },
      { ini:'NP', av:'#7048E8', name:'Nadia P.', tag:'Feature request', tc:'#2C58F6', tb:'#EEF3FF', quote:'Would be nice to customize what shows up here.' } ];
  }

  _flowPos(){ return {
    login:[16,186], onboarding:[222,186], feed:[428,186],
    video:[646,62], create:[646,186], profile:[646,310],
    paywall:[872,124], settings:[872,310] }; }
  _flowEdges(){ return [
    ['login','onboarding',6], ['onboarding','feed',19], ['feed','video',9],
    ['feed','create',24], ['feed','profile',8], ['video','paywall',41], ['profile','settings',5] ]; }

  _screenVM(s, i){ const heatOn = this.state.heatOn; const dc = this._dropColor(s.drop);
    return { id:s.id, name:s.name, type:s.type, accent:s.accent, blocks:this._wire(s.kind, s.accent),
      hits:s.hits, drop:s.drop + '%', keep:(100 - s.drop) + '%', dropC:dc.c, dropB:dc.b, power:s.power, convos:s.convos,
      riseStyle: this._stagger(i || 0),
      heatStyle:{ position:'absolute', inset:0, background:this._heatCss(s.heat), opacity: heatOn ? 0.9 : 0, transition:'opacity .3s cubic-bezier(.32,.72,0,1)', mixBlendMode:'multiply', pointerEvents:'none' },
      agentCount:this._screenAgents(s.id).length,
      metrics:[ {v:s.hits,l:'Hits · 7d'}, {v:s.drop+'%',l:'Left after'}, {v:s.power,l:'Power users'}, {v:s.convos,l:'Conversations'} ],
      onClick:() => this.setState({ selScreen:s.id }) };
  }

  _agents(){ return [
    { name:'Welcome Agent', icon:'party-popper', tint:'#2C58F6', trigger:'On signup', impact:'Activated 27 new users and saved ~3 hours of manual onboarding this week.', stats:[{v:'27',l:'activated'},{v:'3h',l:'saved'}], cta:'View' },
    { name:'Feedback Agent', icon:'message-circle', tint:'#7048E8', trigger:'Weekly', impact:'Collected 32 new responses and discovered 3 new feature requests.', stats:[{v:'32',l:'responses'},{v:'3',l:'requests'}], cta:'View' },
    { name:'Upgrade Agent', icon:'trending-up', tint:'#0E9F8E', trigger:'Usage-based', impact:'Identified 8 expansion opportunities. Potential MRR increase of $1,200.', stats:[{v:'8',l:'opps'},{v:'$1.2k',l:'MRR'}], cta:'View' },
    { name:'Retention Agent', icon:'shield-check', tint:'#DC2B3E', trigger:'Risk trigger', impact:'Prevented 6 high-risk users from churning. All re-engaged after outreach.', stats:[{v:'6',l:'saved'},{v:'100%',l:'re-engaged'}], cta:'Review 6 at-risk users' },
    { name:'Github Agent', icon:'git-branch', tint:'#0F1524', trigger:'On release', impact:'Detected a released bug that could have affected 100+ customers.', stats:[{v:'1',l:'bug found'},{v:'112',l:'affected'}], cta:'Notify affected users' },
  ]; }

  _overview(){ return [
    { title:'Usage Overview', icon:'activity', big:'15,685', unit:'Users analyzed', rows:[
      { dot:'#DC2B3E', lead:'1,654', tail:' users need attention' },
      { dot:'#2C58F6', lead:'Most', tail:' users drop off after inviting teammates' },
      { dot:'#0E9F6E', lead:'Activation', tail:' rate increased 8%' } ] },
    { title:'Product Overview', icon:'git-compare', big:'42', unit:'Features understood', rows:[
      { dot:'#0E9F6E', lead:'AI Replies', tail:' released yesterday' },
      { dot:'#2C58F6', lead:'CSV Import', tail:' is in development' },
      { dot:'#0E9F6E', lead:'18 bugs', tail:' fixed this week' } ] },
    { title:'Revenue Overview', icon:'circle-dollar-sign', big:'$28,550', unit:'Monthly recurring revenue', rows:[
      { dot:'#DC2B3E', lead:'$3,200', tail:' MRR is at risk' },
      { dot:'#2C58F6', lead:'15 upgrade', tail:' opportunities' },
      { dot:'#0E9F6E', lead:'8 renewals', tail:' this week' } ] },
  ]; }

  _attention(){ return [
    { name:'Marcus Bell', ini:'MB', av:'#2C58F6', risk:'Urgent', color:'#DC2B3E', reason:'Reported issues with billing and downgraded their plan.', tag:'Payment failed', time:'2m ago' },
    { name:'Elena Ruiz', ini:'ER', av:'#0E9F8E', risk:'High Risk', color:'#C77700', reason:'No activity in 9 days. High value account.', tag:'Inactivity', time:'5m ago' },
    { name:'Priya Shah', ini:'PS', av:'#7048E8', risk:'Medium Risk', color:'#C77700', reason:'Multiple failed payments in the last 3 days.', tag:'Payment failed', time:'12m ago' },
    { name:'Tom Nguyen', ini:'TN', av:'#DC2B3E', risk:'Urgent', color:'#DC2B3E', reason:'Reported issues with billing and downgraded their plan.', tag:'Payment failed', time:'2m ago' },
    { name:'Sara Kim', ini:'SK', av:'#C77700', risk:'High Risk', color:'#C77700', reason:'No activity in 9 days. High value account.', tag:'Inactivity', time:'5m ago' },
  ]; }

  _activity(){ return [
    { icon:'triangle-alert', lead:'Found 5 users', tail:' to contact about potential churn', time:'5m' },
    { icon:'message-circle', lead:'Feedback Agent', tail:' collected 32 new responses', time:'12m' },
    { icon:'send', lead:'Upgrade campaign', tail:' sent to 87 users', time:'3h' },
    { icon:'sparkles', lead:'New', tail:' churn pattern discovered', time:'9h' },
    { icon:'triangle-alert', lead:'Found 15 users', tail:' to contact about potential churn', time:'1d' },
    { icon:'message-circle', lead:'Feedback Agent', tail:' collected 19 new responses', time:'1d' },
  ]; }

  _seg(active){ return 'seg-item' + (active ? ' is-active' : ''); }

  _seedAgents(){ return [
    { id:'a1', name:'Dogfood - Siddhant only', trigger:null, lastRun:null, tags:[], inReview:3, total:1, sent:6, open:'100%', enabled:false, ready:true },
    { id:'a2', name:'Greet on App Open', trigger:'app_opened', lastRun:null, tags:[], inReview:0, total:0, sent:0, open:'\u2014', enabled:false, ready:true },
    { id:'a3', name:'E2E Send Test', trigger:null, lastRun:null, tags:[], inReview:1, total:2, sent:2, open:'\u2014', enabled:false, ready:true },
    { id:'a4', name:'Daily App Openers', trigger:'app_opened', lastRun:'Jul 29, 02:48 AM', tags:[{l:'alert',t:'blue'},{l:'daily digest',t:'plain'}], inReview:0, total:0, sent:0, open:'\u2014', enabled:false, ready:false },
    { id:'a5', name:'Logout Slack Ping', trigger:'logout_completed', lastRun:'Jul 29, 02:48 AM', tags:[], inReview:0, total:3, sent:0, open:'\u2014', enabled:false, ready:false },
    { id:'a6', name:'Quiet User Check-in', trigger:'app_opened', lastRun:'Jul 29, 02:48 AM', tags:[], inReview:0, total:4, sent:0, open:'\u2014', enabled:false, ready:false },
    { id:'a7', name:'Minro Workers', trigger:'on customer enrichment', lastRun:'Jul 29, 02:48 AM', tags:[], inReview:6, total:9, sent:3, open:'\u2014', enabled:false, ready:false },
    { id:'a8', name:'Hey', trigger:'app_opened', lastRun:'Jul 29, 02:48 AM', tags:[], inReview:16, total:13, sent:4, open:'\u2014', enabled:false, ready:false },
  ]; }

  _grp(a){ return a.enabled ? 'running' : (a.ready ? 'review' : 'paused'); }
  toggleAgent(id){ this.setState(s => ({ agentsList: s.agentsList.map(a => a.id === id ? { ...a, enabled: !a.enabled } : a) })); }

  _triggerTypes(){ return [
    { id:'product', label:'Product event', event:'product_event' },
    { id:'subscription', label:'Subscription event', event:'subscription.updated' },
    { id:'enrichment', label:'Customer enrichment', event:'on customer enrichment' },
    { id:'renewal', label:'On renewal date', event:'on renewal date' },
    { id:'after', label:'After another agent', event:'after another agent' },
  ]; }

  openManual(){ this.setState({ modal:'manual', mStep:1, mName:'', mTrigger:'product', mDesc:'', mDate:'', mSubject:'', mBody:'' }); }
  openCopilot(){ this.setState({ modal:'copilot', cpInput:'', cpMsgs:[], cpPreview:null }); }
  closeModal(){ this.setState({ modal:null }); }
  set(k){ return (e) => this.setState({ [k]: e.target.value }); }
  mNext(){ this.setState(s => ({ mStep: Math.min(3, s.mStep + 1) })); }
  mBack(){ this.setState(s => ({ mStep: Math.max(1, s.mStep - 1) })); }
  createManual(){
    const tt = this._triggerTypes().find(t => t.id === this.state.mTrigger);
    const a = { id:'a' + Date.now(), name: (this.state.mName || 'Untitled agent'), trigger: tt ? tt.event : null,
      lastRun:null, tags:[], inReview:0, total:0, sent:0, open:'\u2014', enabled:false, ready:true };
    this.setState(s => ({ agentsList: [a, ...s.agentsList], modal:null }));
  }

  cpChips(){ return ['Welcome new signups', 'Catch people going quiet before they churn', 'Ping me when a paying customer cancels']; }
  cpSend(text){
    const t = (text != null ? text : this.state.cpInput).trim(); if (!t) return;
    const name = /churn|quiet/i.test(t) ? 'Win back quiet users'
      : /cancel|paying/i.test(t) ? 'Cancellation save'
      : /welcom|signup|sign up|onboard/i.test(t) ? 'Welcome new signups'
      : (t[0].toUpperCase() + t.slice(1, 40)).replace(/\s+\S*$/, '');
    const preview = {
      name,
      trigger: /churn|quiet/i.test(t) ? 'app_opened (14d inactive)' : (/cancel|paying/i.test(t) ? 'subscription.cancelled' : 'signed_up'),
      audience: /churn|quiet/i.test(t) ? '312 customers matched' : (/cancel/i.test(t) ? '9 customers matched' : '27 new signups matched'),
      subject: /churn|quiet/i.test(t) ? 'We miss you at Minro' : (/cancel/i.test(t) ? 'Sorry to see you go — can we help?' : 'Welcome to Minro 👋'),
    };
    this.setState(s => ({ cpInput:'',
      cpMsgs: [...s.cpMsgs, { mine:true, body:t }, { mine:false, body:'Compiled and replayed against your real events — this would have matched ' + preview.audience.toLowerCase() + '. Review it on the right and create when ready.' }],
      cpPreview: preview }));
  }
  cpCreate(){
    const p = this.state.cpPreview; if (!p) return;
    const a = { id:'a' + Date.now(), name:p.name, trigger:p.trigger, lastRun:null, tags:[], inReview:0, total:0, sent:0, open:'\u2014', enabled:false, ready:true };
    this.setState(s => ({ agentsList: [a, ...s.agentsList], modal:null }));
  }

  _agentRows(){
    const list = this.state.agentsList;
    const toView = (a) => {
      const palette = ['#2C58F6','#7048E8','#0E9F8E','#C77700','#DC2B3E','#0B95E0','#D42472','#4B44DC'];
      const hash = a.name.split('').reduce((n,c) => n + c.charCodeAt(0), 0);
      const color = palette[hash % palette.length];
      const iconBg = color + '1A';
      const accent = a.enabled ? '#0E9F6E' : (a.ready ? color : '#B6BECC');
      const kw = (a.name + ' ' + (a.trigger || '')).toLowerCase();
      const icon = /welcom|greet|hey/.test(kw) ? 'hand' : /dogfood/.test(kw) ? 'bone' : /e2e|test/.test(kw) ? 'flask-conical'
        : /daily|digest|open/.test(kw) ? 'sunrise' : /logout|slack/.test(kw) ? 'bell-ring' : /quiet/.test(kw) ? 'moon'
        : /worker|enrich/.test(kw) ? 'sparkles' : 'workflow';
      const openPct = /%$/.test(a.open) ? parseInt(a.open) : null;
      const metrics = [ { v:a.inReview, l:'In review' }, { v:a.total, l:'Total users' }, { v:a.sent, l:'Sent' } ];
      const spark = [0,1,2,3,4,5].map(i => 22 + ((hash * (i * 7 + 11)) % 78)).map((v, i) => ({
        style:{ width:'4px', height:v + '%', minHeight:'3px', borderRadius:'2px', background:accent,
          opacity: 0.28 + (i / 5) * 0.5, transition:'height .4s cubic-bezier(.32,.72,0,1)' } }));
      const ring = { style:{ width:'44px', height:'44px', borderRadius:'50%', flexShrink:0, display:'flex', alignItems:'center', justifyContent:'center',
        background: openPct != null ? ('conic-gradient(' + accent + ' ' + Math.round(openPct * 3.6) + 'deg, #E8EBF2 0deg)') : '#E8EBF2',
        boxShadow: openPct != null ? ('0 0 0 1px ' + accent + '22') : 'none' }, label: openPct != null ? a.open : '—' };
      const tags = (a.tags || []).map(t => ({ l:t.l, style: t.t === 'blue'
        ? { fontSize:'10.5px', fontWeight:800, letterSpacing:'0.04em', textTransform:'uppercase', color:'#2C58F6', background:'#EEF3FF', padding:'2.5px 8px', borderRadius:'20px' }
        : { fontSize:'11.5px', fontWeight:600, color:'#98A2B3' } }));
      const mono = a.trigger ? !a.trigger.includes(' ') : false;
      return { id:a.id, name:a.name, trigger:a.trigger, noTrigger: !a.trigger, hasTags: (a.tags || []).length > 0,
        trigStyle: mono ? { fontFamily:'ui-monospace,SFMono-Regular,Menlo,monospace', fontSize:'11.5px', color:'#414C61', fontWeight:500 } : { fontSize:'12.5px', color:'#6C778C', fontWeight:500 },
        mono, lastRun:a.lastRun, tags, metrics, enabled:a.enabled, color, iconBg, icon, accent, spark, ring,
        onToggle: () => this.toggleAgent(a.id),
        toggleStyle: { width:'38px', height:'22px', borderRadius:'20px', flexShrink:0, cursor:'pointer', position:'relative',
          background: a.enabled ? 'linear-gradient(180deg,#4670FF,#2C58F6)' : '#DDE2EC',
          boxShadow: a.enabled ? '0 2px 8px -2px rgba(44,88,246,0.8), inset 0 1px 0 rgba(255,255,255,0.3)' : 'inset 0 1px 2px rgba(14,22,45,0.12)',
          transition:'background .2s cubic-bezier(.32,.72,0,1), box-shadow .2s' },
        knobStyle: { position:'absolute', top:'2px', left: a.enabled ? '18px' : '2px', width:'18px', height:'18px', borderRadius:'50%',
          background:'#fff', transition:'left .2s cubic-bezier(.32,.72,0,1)', boxShadow:'0 1px 3px rgba(14,22,45,0.35)' } };
    };
    const running = list.filter(a => this._grp(a) === 'running').map(toView);
    const review = list.filter(a => this._grp(a) === 'review').map(toView);
    const paused = list.filter(a => this._grp(a) === 'paused').map(toView);
    const runningCount = list.filter(a => a.enabled).length;
    const emails = list.reduce((n, a) => n + (a.sent || 0), 0);
    const openVals = list.filter(a => /%$/.test(a.open)).map(a => parseInt(a.open));
    const avgOpen = openVals.length ? Math.round(openVals.reduce((n, v) => n + v, 0) / openVals.length) + '%' : '\u2014';
    const weekSpark = [46,62,54,78,70,92,84].map(v => ({ style:{ width:'8px', height:v + '%', borderRadius:'4px 4px 2px 2px',
      background: v >= 80 ? 'linear-gradient(180deg,#4670FF,#2C58F6)' : '#D3DEFD',
      transition:'height .45s cubic-bezier(.32,.72,0,1)' } }));
    return { running, review, paused, runningCount, reviewCount: review.length, pausedCount: list.length - runningCount, total: list.length, emails, avgOpen, weekSpark,
      hasRunning: running.length > 0, hasReview: review.length > 0, hasPaused: paused.length > 0 };
  }

  _notifStats(){ return [
    { icon:'send', v:'24,918', l:'Notifications sent', delta:'+12%', dc:'#0E9F6E', db:'#E6F7F0' },
    { icon:'eye', v:'19,204', l:'Actually displayed', delta:'77% shown', dc:'#2C58F6', db:'#EEF3FF' },
    { icon:'mouse-pointer-click', v:'6,842', l:'Opened', delta:'35.6% rate', dc:'#2C58F6', db:'#EEF3FF' },
    { icon:'zap', v:'2,113', l:'Actioned', delta:'11% CTR', dc:'#C77700', db:'#FDF3E2' },
  ].map((n, i) => ({ ...n, riseStyle: this._stagger(i), riseDelay: 'animation-delay:' + this._stagger(i).animationDelay + ';' })); }

  _hourly(){ const d=[8,4,3,10,38,62,88,100,74,52,30,14]; const lb=['12a','2a','4a','6a','8a','10a','12p','2p','4p','6p','8p','10p'];
    return d.map((v,i)=>({ h:lb[i], v,
      bar:{ width:'100%', height:v+'%', minHeight:'5px', borderRadius:'7px 7px 3px 3px',
        background: v>=80 ? 'linear-gradient(180deg,#4670FF,#2C58F6)' : (v>=40 ? 'linear-gradient(180deg,#8FAAFB,#7B9BFA)' : '#D3DEFD') },
      barDark:{ flex:'1', height:Math.max(v,6)+'%', minHeight:'4px', borderRadius:'4px 4px 1px 1px',
        background: v>=80 ? 'linear-gradient(180deg,#9DB4FF,#5B7DFF)' : 'rgba(120,155,255,0.32)' } }));
  }

  _notifTypes(){ return [
    { name:'New reply received', icon:'reply', color:'#2C58F6', sent:'8,420', opened:'3,536', open:'42%', pct:42 },
    { name:'Task assigned to you', icon:'square-check-big', color:'#7048E8', sent:'5,110', opened:'1,941', open:'38%', pct:38 },
    { name:'Churn risk detected', icon:'triangle-alert', color:'#DC2B3E', sent:'3,240', opened:'1,652', open:'51%', pct:51 },
    { name:'Upgrade available', icon:'trending-up', color:'#0E9F8E', sent:'4,880', opened:'1,415', open:'29%', pct:29 },
    { name:'Weekly summary ready', icon:'file-text', color:'#C77700', sent:'3,268', opened:'1,503', open:'46%', pct:46 },
  ].map(t=>({ ...t, barStyle:{ height:'100%', width:t.pct+'%', borderRadius:'20px', background:t.color,
    transition:'width .5s cubic-bezier(.32,.72,0,1)' } })); }

  _seedThreads(){ return [
    { id:1, who:'Marcus Bell', ini:'MB', av:'#2C58F6', agent:'Retention Agent', subject:'Re: We noticed you\u2019ve been quiet', time:'2m', kind:'reply', resolved:false, messages:[
      { from:'agent', name:'Retention Agent', time:'Yesterday, 9:12 AM', body:'Hi Marcus \u2014 we noticed you haven\u2019t logged in for a couple of weeks. Anything we can help unblock? Happy to jump on a quick call.' },
      { from:'them', name:'Marcus Bell', time:'2m ago', body:'Honestly the billing thing frustrated me. Can someone actually explain the new pricing before I decide whether to stay?' },
    ] },
    { id:2, who:'Elena Ruiz', ini:'ER', av:'#0E9F8E', agent:'Upgrade Agent', subject:'Re: Ready to unlock more seats?', time:'18m', kind:'reply', resolved:false, messages:[
      { from:'agent', name:'Upgrade Agent', time:'Today, 8:40 AM', body:'Hi Elena, your team hit the seat limit twice this week. Want me to show you the Team plan?' },
      { from:'them', name:'Elena Ruiz', time:'18m ago', body:'Yes! We want to add 12 seats. What\u2019s the best plan for a team our size?' },
    ] },
    { id:3, who:'Priya Shah', ini:'PS', av:'#7048E8', agent:'Feedback Agent', subject:'Re: Quick question about your workflow', time:'1h', kind:'reply', resolved:false, messages:[
      { from:'agent', name:'Feedback Agent', time:'Today, 7:05 AM', body:'Hi Priya, quick one \u2014 what\u2019s the single biggest thing missing from Minro for you right now?' },
      { from:'them', name:'Priya Shah', time:'1h ago', body:'The CSV import is a dealbreaker for us right now, any ETA on that?' },
    ] },
    { id:4, who:'Lena Fischer', ini:'LF', av:'#DC2B3E', agent:'Retention Agent', subject:'Re: Checking in on your trial', time:'4h', kind:'followup', resolved:false, messages:[
      { from:'agent', name:'Retention Agent', time:'4 days ago', body:'Hi Lena, how\u2019s the trial going? Let me know if you\u2019d like a hand setting up your first agent.' },
      { from:'them', name:'Lena Fischer', time:'4h ago', body:'Sorry, been swamped. Can you resend the setup guide? Trial ends Friday and I don\u2019t want to lose my config.' },
    ] },
    { id:5, who:'Tom Nguyen', ini:'TN', av:'#0F1524', agent:'Welcome Agent', subject:'Welcome to Minro \u2014 let\u2019s get you set up', time:'3h', kind:'sent', resolved:false, messages:[
      { from:'agent', name:'Welcome Agent', time:'3h ago', body:'Hi Tom, thanks for signing up! Here are three things to try in your first week to get value fast.' },
    ] },
    { id:6, who:'Sara Kim', ini:'SK', av:'#C77700', agent:'Feedback Agent', subject:'Mind sharing 2 minutes of feedback?', time:'5h', kind:'opened', resolved:false, messages:[
      { from:'agent', name:'Feedback Agent', time:'5h ago', body:'Hi Sara, you\u2019ve been using Minro for a month now \u2014 we\u2019d love to hear how it\u2019s going. Two quick questions inside.' },
    ] },
    { id:7, who:'David Osei', ini:'DO', av:'#0E9F8E', agent:'Upgrade Agent', subject:'You\u2019re close to your usage limit', time:'1d', kind:'sent', resolved:false, messages:[
      { from:'agent', name:'Upgrade Agent', time:'1d ago', body:'Hi David, you\u2019ve used 92% of your monthly quota. Here\u2019s how to keep things running smoothly.' },
    ] },
  ]; }

  _needsReply(t){ return !t.resolved && (t.kind === 'reply' || t.kind === 'followup'); }
  _match(t, tab){ if (tab === 'all') return true; if (tab === 'reply') return this._needsReply(t); return !this._needsReply(t); }
  _pillFor(t){
    if (t.resolved) return { label:'Replied', sc:'#0E9F6E', sb:'#E6F7F0' };
    if (t.kind === 'reply') return { label:'Needs reply', sc:'#DC2B3E', sb:'#FDECEE' };
    if (t.kind === 'followup') return { label:'Follow up', sc:'#C77700', sb:'#FDF3E2' };
    if (t.kind === 'opened') return { label:'Opened', sc:'#2C58F6', sb:'#EEF3FF' };
    return { label:'Sent', sc:'#0E9F6E', sb:'#E6F7F0' };
  }
  _openId(){ const s = this.state; const list = s.threads.filter(t => this._match(t, s.inboxTab));
    if (s.selectedId != null && s.threads.some(t => t.id === s.selectedId)) return s.selectedId;
    return list.length ? list[0].id : null; }
  selectThread(id){ this.setState({ selectedId: id, draft: '' }); }
  onDraft(e){ this.setState({ draft: e.target.value }); }
  sendReply(){ const d = (this.state.draft || '').trim(); if (!d) return; const id = this._openId(); if (id == null) return;
    this.setState(s => ({ draft: '', inboxTab: 'all', selectedId: id,
      threads: s.threads.map(t => t.id === id ? { ...t, resolved: true, time: 'now',
        messages: [...t.messages, { from:'you', name:'You', time:'Just now', body: d }] } : t) })); }
  resolveThread(id){ this.setState(s => ({ threads: s.threads.map(t => t.id === id ? { ...t, resolved: true } : t) })); }
  openInInbox(id){ this.setState({ screen:'inbox', inboxTab:'all', selectedId: id, draft: '' }); }
  _bubble(from){
    const base = { padding:'12px 15px', fontSize:'13.5px', lineHeight:1.6, letterSpacing:'-0.005em' };
    if (from === 'you') return { ...base, background:'linear-gradient(160deg,#4670FF,#2C58F6)', color:'#fff',
      borderRadius:'16px 16px 5px 16px', boxShadow:'0 6px 18px -8px rgba(44,88,246,0.85)' };
    if (from === 'agent') return { ...base, background:'#F3F6FF', color:'#1E42D6',
      borderRadius:'16px 16px 5px 16px', border:'1px solid #DCE5FF' };
    return { ...base, background:'#fff', color:'#0F1524', borderRadius:'16px 16px 16px 5px',
      border:'1px solid rgba(14,22,45,0.08)', boxShadow:'0 1px 2px rgba(12,17,32,0.05)' };
  }

  renderVals(){
    const screen = this.state.screen;
    const lay = this.state.notifLayout;
    const itab = this.state.inboxTab;
    const threads = this.state.threads;
    const needCount = threads.filter(t => this._needsReply(t)).length;
    const openId = this._openId();
    const open = threads.find(t => t.id === openId) || null;
    const inboxRows = threads.filter(t => this._match(t, itab)).map(t => {
      const p = this._pillFor(t); const last = t.messages[t.messages.length - 1];
      const sel = t.id === openId;
      return { id:t.id, who:t.who, ini:t.ini, av:t.av, agent:t.agent, subject:t.subject, time:t.time,
        status:p.label, sc:p.sc, sb:p.sb, preview: last ? last.body : '',
        onClick: () => this.selectThread(t.id),
        rowCls: 'inbox-row' + (sel ? ' is-sel' : '') };
    });
    let openView = null;
    if (open) { const p = this._pillFor(open);
      openView = { who:open.who, ini:open.ini, av:open.av, agent:open.agent, subject:open.subject, status:p.label, sc:p.sc, sb:p.sb,
        msgs: open.messages.map(mm => { const right = mm.from === 'you' || mm.from === 'agent';
          return { name:mm.name, time:mm.time, body:mm.body,
            wrap:{ display:'flex', justifyContent: right ? 'flex-end' : 'flex-start', marginBottom:'16px' },
            col:{ maxWidth:'82%', display:'flex', flexDirection:'column', alignItems: right ? 'flex-end' : 'flex-start', gap:'6px' },
            meta:{ fontSize:'11px', color:'#98A2B3', fontWeight:700, letterSpacing:'0.01em' },
            bubble: this._bubble(mm.from) }; }) };
    }
    const followRows = threads.filter(t => this._needsReply(t)).map(t => {
      const p = this._pillFor(t); const last = t.messages[t.messages.length - 1];
      return { id:t.id, who:t.who, ini:t.ini, av:t.av, agent:t.agent, subject:t.subject, time:t.time,
        status:p.label, sc:p.sc, sb:p.sb, preview: last ? last.body : '',
        onOpen: () => this.openInInbox(t.id), onDone: () => this.resolveThread(t.id) };
    }).map((f, i) => ({ ...f, riseStyle: this._stagger(i) }));
    const A = this._agentRows();
    const HV = this.state.homeView;
    const screensRaw = this._screens();
    const screens = screensRaw.map((s, i) => this._screenVM(s, i));
    const smap = {}; screens.forEach(s => { smap[s.id] = s; });
    const pos = this._flowPos(); const NW = 152, NH = 116;
    const flowNodes = screens.map(s => ({ ...s, boxStyle: { position:'absolute', left:pos[s.id][0]+'px', top:pos[s.id][1]+'px', width:NW+'px' } }));
    const flowEdges = this._flowEdges().map(([a,b,d]) => {
      const dc = this._dropColor(d);
      const x1 = pos[a][0] + NW, y1 = pos[a][1] + NH/2, x2 = pos[b][0], y2 = pos[b][1] + NH/2;
      return { x1, y1, x2, y2, cx1:x1+38, cx2:x2-38, color:dc.c, drop:d+'%', dash: d >= 25 ? '5 5' : 'none',
        labelStyle:{ position:'absolute', left:((x1+x2)/2 - 22)+'px', top:((y1+y2)/2 - 12)+'px',
          background:'#fff', border:'1px solid '+dc.b, color:dc.c, fontSize:'10.5px', fontWeight:800,
          letterSpacing:'-0.01em', padding:'2.5px 8px', borderRadius:'20px',
          boxShadow:'0 2px 8px -2px rgba(12,17,32,0.18)' } };
    });
    const selRaw = this.state.selScreen ? screensRaw.find(x => x.id === this.state.selScreen) : null;
    const sel = selRaw ? this._screenVM(selRaw) : null;
    const selAgents = selRaw ? this._screenAgents(selRaw.id) : [];
    const selConvos = selRaw ? this._screenConvos(selRaw.id) : [];
    const navItems = this._nav().map(n => {
      const active = n.id === screen;
      const badge = (n.id === 'inbox' || n.id === 'followups') ? (needCount || undefined) : undefined;
      return { ...n, badge, onClick: () => this.go(n.id),
        cls: 'nav-item' + (active ? ' is-active' : '') };
    });
    const stubMap = {
      users:{label:'Users', icon:'users'},
      aichat:{label:'AI chat', icon:'message-square'},
    };
    const stub = stubMap[screen];
    const rot = this.state.impactIndex % 5;
    const agents = this._agents();
    const rotated = agents.slice(rot).concat(agents.slice(0, rot));
    return {
      navItems,
      savedViews: ['At-risk paid','Trial day 5\u20137','Quiet 14d+','Power users'],
      isHome: screen === 'home',
      isAgents: screen === 'agents',
      isNotif: screen === 'notifications',
      isInbox: screen === 'inbox',
      isFollowups: screen === 'followups',
      isStub: !!stub,
      stubLabel: stub ? stub.label : '',
      stubIcon: stub ? stub.icon : 'box',
      agents: rotated,
      overview: this._overview(),
      attention: this._attention(),
      activity: this._activity(),
      goAgents: () => this.go('agents'),
      goUsers: () => this.go('users'),
      goHome: () => this.go('home'),
      goNotif: () => this.go('notifications'),
      impactNext: () => this.setState(s => ({ impactIndex: s.impactIndex + 1 })),
      impactPrev: () => this.setState(s => ({ impactIndex: s.impactIndex + 4 })),

      product: this.state.product,
      homeStats: [
        { icon:'layout-grid', v:'8', l:'Screens tracked' },
        { icon:'users', v:'15.7k', l:'Users this week' },
        { icon:'messages-square', v:'412', l:'Conversations collected' },
        { icon:'route', v:'68%', l:'Reach the core loop' },
      ],
      isList: HV === 'list', isFlow: HV === 'flow',
      listTabCls: this._seg(HV === 'list'), flowTabCls: this._seg(HV === 'flow'),
      setList: () => this.setState({ homeView:'list' }), setFlow: () => this.setState({ homeView:'flow' }),
      heatOn: this.state.heatOn,
      heatCls: 'chip-toggle' + (this.state.heatOn ? ' is-on' : ''),
      toggleHeat: () => this.setState(s => ({ heatOn: !s.heatOn })),
      screens, flowNodes, flowEdges,
      sel, hasSel: !!sel, closeSel: () => this.setState({ selScreen:null }),
      selAgents, selHasAgents: selAgents.length > 0, selConvos,

      ...A,
      openManual: () => this.openManual(),
      openCopilot: () => this.openCopilot(),
      closeModal: () => this.closeModal(),
      showCopilot: this.state.modal === 'copilot',
      showManual: this.state.modal === 'manual',
      anyModal: this.state.modal != null,
      stop: (e) => e.stopPropagation(),
      noCpPreview: this.state.cpPreview == null,
      mNotLast: this.state.mStep < 3,

      mStep: this.state.mStep,
      mName: this.state.mName, onMName: this.set('mName'),
      mDesc: this.state.mDesc, onMDesc: this.set('mDesc'),
      mDate: this.state.mDate, onMDate: this.set('mDate'),
      mSubject: this.state.mSubject, onMSubject: this.set('mSubject'),
      mBody: this.state.mBody, onMBody: this.set('mBody'),
      stepTrigger: this.state.mStep === 1, stepMessage: this.state.mStep === 2, stepDelivery: this.state.mStep === 3,
      mNotFirst: this.state.mStep > 1, mLast: this.state.mStep === 3,
      mBack: () => this.mBack(), mNext: () => this.mNext(), mCreate: () => this.createManual(),
      steps: [ {n:1,l:'Trigger'}, {n:2,l:'Message'}, {n:3,l:'Delivery'} ].map(s => ({
        label: s.n + ' · ' + s.l, active: this.state.mStep === s.n,
        cls: 'step' + (this.state.mStep === s.n ? ' is-active' : '') })),
      triggerTypes: this._triggerTypes().map(t => ({ label:t.label, active: this.state.mTrigger === t.id,
        onClick: () => this.setState({ mTrigger: t.id }),
        cls: this._seg(this.state.mTrigger === t.id) })),

      cpInput: this.state.cpInput, onCpInput: this.set('cpInput'),
      cpSend: () => this.cpSend(), cpCreate: () => this.cpCreate(),
      cpChips: this.cpChips().map(c => ({ text:c, onClick: () => this.cpSend(c) })),
      cpMsgs: this.state.cpMsgs.map(m => ({ body:m.body,
        wrap: { display:'flex', justifyContent: m.mine ? 'flex-end' : 'flex-start', marginBottom:'10px' },
        bubble: m.mine
          ? { maxWidth:'85%', background:'linear-gradient(160deg,#4670FF,#2C58F6)', color:'#fff', padding:'11px 14px',
              borderRadius:'14px 14px 4px 14px', fontSize:'13px', lineHeight:1.55,
              boxShadow:'0 6px 16px -8px rgba(44,88,246,0.85)' }
          : { maxWidth:'85%', background:'#fff', color:'#0F1524', padding:'11px 14px',
              borderRadius:'14px 14px 14px 4px', fontSize:'13px', lineHeight:1.55,
              border:'1px solid rgba(14,22,45,0.08)', boxShadow:'0 1px 2px rgba(12,17,32,0.05)' } })),
      cpPreview: this.state.cpPreview, cpHasPreview: this.state.cpPreview != null,

      layoutA: lay === 'a',
      layoutB: lay === 'b',
      setLayoutA: () => this.setState({ notifLayout:'a' }),
      setLayoutB: () => this.setState({ notifLayout:'b' }),
      tabACls: this._seg(lay === 'a'),
      tabBCls: this._seg(lay === 'b'),
      notifStats: this._notifStats(),
      hourly: this._hourly(),
      notifTypes: this._notifTypes(),

      inboxTabs: [
        { id:'reply', label:'Needs reply', badge: needCount || undefined },
        { id:'sent', label:'Sent' },
        { id:'all', label:'All' },
      ].map(t => ({ ...t, onClick: () => this.setState({ inboxTab: t.id }),
        cls: 'tab' + (itab === t.id ? ' is-active' : '') })),
      inboxRows,
      openView,
      hasOpen: !!open,
      noOpen: !open,
      draft: this.state.draft,
      onDraft: (e) => this.onDraft(e),
      sendReply: () => this.sendReply(),
      resolveOpen: () => { if (openId != null) this.resolveThread(openId); },
      followRows,
      hasFollow: followRows.length > 0,
      noFollow: followRows.length === 0,
      followCount: needCount,
    };
  }
}
