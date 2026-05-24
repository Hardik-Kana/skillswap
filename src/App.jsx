import { useState } from "react";

export default function SkillSwapPrototype() {
  const [page, setPage] = useState("home");
  const [bookedSessions, setBookedSessions] = useState([
    { skill: "Excel Shortcuts", host: "Sarah M.", date: "2026-05-25", time: "14:00", status: "Confirmed" },
  ]);
  const [notification, setNotification] = useState("");
  const [points, setPoints] = useState(20);
  const [messages, setMessages] = useState([
    { from: "them", text: "Hi! Looking forward to the Excel shortcuts session." },
    { from: "me", text: "Great! I'll show you 10 useful productivity tricks." },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const [confirmedSession, setConfirmedSession] = useState(null);
  const [searchResults, setSearchResults] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchCategory, setSearchCategory] = useState("");
  const [searchDate, setSearchDate] = useState("");
  const [selectedHost, setSelectedHost] = useState(null);
  const [cancelModal, setCancelModal] = useState(null); // { index, skill }

  const userName = "Hardik";

  const skills = [
    { name: "Excel Shortcuts", user: "Sarah M.", time: "14:00", rating: "4.9★", category: "Productivity" },
    { name: "Java Basics", user: "David K.", time: "15:30", rating: "4.8★", category: "Programming" },
    { name: "APA Referencing", user: "Jessica P.", time: "17:00", rating: "5.0★", category: "Academic Skills" },
    { name: "Python Basics", user: "Liam T.", time: "10:00", rating: "4.7★", category: "Programming" },
    { name: "Essay Writing", user: "Amara N.", time: "11:00", rating: "4.9★", category: "Academic Skills" },
    { name: "Time Management", user: "Priya K.", time: "13:00", rating: "5.0★", category: "Productivity" },
  ];

  const hostProfiles = {
    "Sarah M.": {
      name: "Sarah M.", initials: "SM", color: "bg-blue-600",
      bio: "3rd year Business student passionate about productivity tools and helping peers work smarter. I love teaching Excel tricks I've picked up over the years!",
      sessions: 24, rating: "4.9★", badge: "🥇 Gold Learner",
      skills: ["Excel Shortcuts", "Google Sheets Basics", "Data Visualisation"],
      reviews: [
        { reviewer: "Hardik K.", rating: "5.0★", text: "Sarah explained Excel shortcuts so clearly. Saved me hours every week!" },
        { reviewer: "Amara N.", rating: "5.0★", text: "Very patient and knowledgeable. Highly recommend!" },
        { reviewer: "Liam T.", rating: "4.8★", text: "Great session, learned a lot in just 15 minutes." },
      ],
    },
    "David K.": {
      name: "David K.", initials: "DK", color: "bg-green-600",
      bio: "Computer Science student specialising in Java and backend development. I enjoy breaking down complex programming concepts into simple, understandable steps.",
      sessions: 18, rating: "4.8★", badge: "🥈 Silver Learner",
      skills: ["Java Basics", "Object Oriented Programming", "Data Structures"],
      reviews: [
        { reviewer: "Jessica P.", rating: "4.8★", text: "David made Java concepts easy to understand. Really helpful!" },
        { reviewer: "Priya K.", rating: "4.9★", text: "Very clear explanations, would book again." },
      ],
    },
    "Jessica P.": {
      name: "Jessica P.", initials: "JP", color: "bg-purple-600",
      bio: "English Literature student with a passion for academic writing. I help students master APA referencing and essay structure to improve their grades.",
      sessions: 31, rating: "5.0★", badge: "🥇 Gold Learner",
      skills: ["APA Referencing", "Essay Writing", "Harvard Referencing"],
      reviews: [
        { reviewer: "David K.", rating: "5.0★", text: "Jessica helped me fix all my referencing issues. Perfect session!" },
        { reviewer: "Hardik K.", rating: "5.0★", text: "So helpful and detailed. My assignment improved a lot." },
        { reviewer: "Amara N.", rating: "5.0★", text: "Best session I've had on SkillSwap. Highly recommended!" },
      ],
    },
  };

  const communityFeed = [
    { user: "Liam T.", action: "just booked", skill: "APA Referencing", time: "2 mins ago", icon: "📚" },
    { user: "Amara N.", action: "completed a session on", skill: "Java Basics", time: "15 mins ago", icon: "✅" },
    { user: "Priya K.", action: "earned a Gold badge for", skill: "Time Management", time: "30 mins ago", icon: "🥇" },
    { user: "Jessica P.", action: "posted a new session:", skill: "Harvard Referencing", time: "1 hr ago", icon: "🆕" },
    { user: "David K.", action: "received a 5★ review for", skill: "Java Basics", time: "2 hrs ago", icon: "⭐" },
    { user: "Sarah M.", action: "completed 25 sessions on", skill: "Excel Shortcuts", time: "3 hrs ago", icon: "🎉" },
  ];

  const getBadge = (pts) => {
    if (pts >= 60) return { label: "🥇 Gold Learner", color: "text-yellow-600 bg-yellow-100" };
    if (pts >= 30) return { label: "🥈 Silver Learner", color: "text-gray-600 bg-gray-100" };
    return { label: "🥉 Bronze Learner", color: "text-orange-600 bg-orange-100" };
  };

  const badge = getBadge(points);

  const bookSession = (skill) => {
    const alreadyBooked = bookedSessions.find((s) => s.skill === skill.name);
    if (alreadyBooked) { showNotification(`⚠️ You already booked "${skill.name}"!`); return; }
    const today = new Date();
    today.setDate(today.getDate() + Math.floor(Math.random() * 5) + 1);
    const dateStr = today.toISOString().split("T")[0];
    const newSession = { skill: skill.name, host: skill.user, date: dateStr, time: skill.time, status: "Confirmed" };
    setBookedSessions((prev) => [...prev, newSession]);
    setPoints((prev) => prev + 10);
    setConfirmedSession({ ...newSession, category: skill.category, rating: skill.rating });
    setPage("confirmation");
  };

  const promptCancel = (index) => {
    setCancelModal({ index, skill: bookedSessions[index].skill });
  };

  const confirmCancel = () => {
    const session = bookedSessions[cancelModal.index];
    setBookedSessions((prev) => prev.filter((_, i) => i !== cancelModal.index));
    setPoints((prev) => Math.max(0, prev - 10));
    showNotification(`❌ "${session.skill}" session cancelled.`);
    setCancelModal(null);
  };

  const showNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3500);
  };

  const sendMessage = () => {
    if (!newMessage.trim()) return;
    setMessages((prev) => [...prev, { from: "me", text: newMessage }]);
    setNewMessage("");
    setTimeout(() => setMessages((prev) => [...prev, { from: "them", text: "Thanks for your message! See you at the session 😊" }]), 1000);
  };

  const handleSearch = () => {
    let results = skills;
    if (searchQuery) results = results.filter((s) => s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.user.toLowerCase().includes(searchQuery.toLowerCase()));
    if (searchCategory && searchCategory !== "Select Category") results = results.filter((s) => s.category === searchCategory);
    setSearchResults(results);
    setPage("search");
  };

  const openProfile = (hostName) => {
    setSelectedHost(hostProfiles[hostName] || null);
    setPage("profile");
  };

  const SkillCard = ({ skill }) => {
    const isBooked = bookedSessions.find((s) => s.skill === skill.name);
    return (
      <div className="border border-gray-200 rounded-3xl p-6 shadow hover:shadow-xl transition bg-white">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="text-2xl font-bold">{skill.name}</h4>
            <button onClick={() => openProfile(skill.user)} className="text-blue-600 hover:underline text-sm font-semibold">👤 {skill.user}</button>
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full mt-1 inline-block ml-2">{skill.category}</span>
          </div>
          <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-sm font-semibold">{skill.rating}</span>
        </div>
        <div className="space-y-2 mb-6">
          <p><strong>Duration:</strong> 15 Minutes</p>
          <p><strong>Available:</strong> {skill.time}</p>
          <p className="text-green-600 text-sm font-semibold">+10 points on booking 🎯</p>
        </div>
        {isBooked ? (
          <button className="w-full bg-green-100 text-green-700 py-3 rounded-xl font-semibold cursor-default">✅ Booked</button>
        ) : (
          <button onClick={() => bookSession(skill)} className="w-full bg-blue-700 text-white py-3 rounded-xl hover:bg-blue-800 transition">Book Session</button>
        )}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-100 text-gray-800 font-sans">

      {/* Cancel Confirmation Modal */}
      {cancelModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full mx-4 text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">⚠️</span>
            </div>
            <h3 className="text-2xl font-bold mb-2">Cancel Session?</h3>
            <p className="text-gray-500 mb-2">Are you sure you want to cancel:</p>
            <p className="text-blue-700 font-bold text-lg mb-6">"{cancelModal.skill}"</p>
            <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 mb-6">
              <p className="text-yellow-700 text-sm font-semibold">⚠️ You will lose 10 points if you cancel.</p>
            </div>
            <div className="flex gap-4 justify-center">
              <button
                onClick={confirmCancel}
                className="bg-red-500 text-white px-8 py-3 rounded-xl hover:bg-red-600 transition font-semibold"
              >
                Yes, Cancel Session
              </button>
              <button
                onClick={() => setCancelModal(null)}
                className="bg-gray-100 text-gray-700 px-8 py-3 rounded-xl hover:bg-gray-200 transition font-semibold"
              >
                Keep Session
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Notification Toast */}
      {notification && (
        <div className="fixed top-6 left-1/2 transform -translate-x-1/2 bg-blue-700 text-white px-8 py-4 rounded-2xl shadow-xl z-50 text-lg font-semibold">{notification}</div>
      )}

      {/* Header */}
      <header className="bg-blue-700 text-white shadow-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-3xl font-bold cursor-pointer" onClick={() => setPage("home")}>SkillSwap Micro-Scheduler</h1>
          <nav className="space-x-4 flex items-center">
            <button onClick={() => setPage("home")} className="text-white font-semibold hover:underline">Home</button>
            <button onClick={() => setPage("community")} className="text-white font-semibold hover:underline">Community</button>
            <button onClick={() => setPage("dashboard")} className="text-white font-semibold hover:underline">
              Dashboard
              {bookedSessions.length > 0 && <span className="ml-2 bg-yellow-400 text-black text-xs font-bold px-2 py-0.5 rounded-full">{bookedSessions.length}</span>}
            </button>
            <button onClick={() => setPage("messages")} className="text-white font-semibold hover:underline">Messages</button>
            <button className="bg-white text-blue-700 px-4 py-2 rounded-xl font-semibold hover:bg-gray-100">Login</button>
            <button className="bg-yellow-400 text-black px-4 py-2 rounded-xl font-semibold hover:bg-yellow-300">Register</button>
          </nav>
        </div>
      </header>

      {/* HOME PAGE */}
      {page === "home" && (
        <>
          <div className="bg-blue-50 border-b border-blue-100 py-4 px-6">
            <div className="max-w-7xl mx-auto flex justify-between items-center">
              <p className="text-blue-800 font-semibold text-lg">👋 Welcome back, {userName}! Ready to learn something new today?</p>
              <span className={`px-4 py-1 rounded-full text-sm font-bold ${badge.color}`}>{badge.label} — {points} pts</span>
            </div>
          </div>

          <section className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-5xl font-bold mb-6 leading-tight">Learn Skills in Just 15 Minutes</h2>
              <p className="text-lg text-gray-600 mb-6">Connect with fellow students to exchange quick practical skills, academic tips, and productivity hacks through short peer-to-peer sessions.</p>
              <div className="flex gap-4">
                <button className="bg-blue-700 text-white px-6 py-3 rounded-2xl shadow hover:bg-blue-800 transition">Offer a Skill</button>
                <button className="bg-white border border-blue-700 text-blue-700 px-6 py-3 rounded-2xl hover:bg-blue-50 transition">Find a Session</button>
              </div>
            </div>
            <div className="bg-white p-8 rounded-3xl shadow-xl">
              <h3 className="text-2xl font-bold mb-4">Quick Session Booking</h3>
              <div className="space-y-4">
                <input type="text" placeholder="Search skill or host name..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full border rounded-xl p-3" />
                <select value={searchCategory} onChange={(e) => setSearchCategory(e.target.value)} className="w-full border rounded-xl p-3">
                  <option>Select Category</option>
                  <option>Programming</option>
                  <option>Academic Skills</option>
                  <option>Productivity</option>
                </select>
                <input type="date" value={searchDate} onChange={(e) => setSearchDate(e.target.value)} className="w-full border rounded-xl p-3" />
                <button onClick={handleSearch} className="w-full bg-green-600 text-white py-3 rounded-xl hover:bg-green-700 transition">Search Sessions</button>
              </div>
            </div>
          </section>

          <section className="max-w-7xl mx-auto px-6 pb-12">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-3xl shadow-lg cursor-pointer hover:shadow-xl transition" onClick={() => setPage("dashboard")}>
                <h4 className="text-xl font-bold mb-2">Upcoming Sessions</h4>
                <p className="text-gray-600">View and manage your upcoming bookings.</p>
                <div className="mt-4 text-blue-700 font-semibold">{bookedSessions.length} Sessions Scheduled</div>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-lg cursor-pointer hover:shadow-xl transition" onClick={() => setPage("community")}>
                <h4 className="text-xl font-bold mb-2">Community Feed</h4>
                <p className="text-gray-600">See what your peers are learning right now.</p>
                <div className="mt-4 text-purple-600 font-semibold">6 Recent Activities</div>
              </div>
              <div className="bg-white p-6 rounded-3xl shadow-lg cursor-pointer hover:shadow-xl transition" onClick={() => setPage("messages")}>
                <h4 className="text-xl font-bold mb-2">Messages</h4>
                <p className="text-gray-600">Chat with peers before your sessions.</p>
                <div className="mt-4 text-green-600 font-semibold">{messages.length} Messages</div>
              </div>
            </div>
          </section>

          <section className="bg-white py-12">
            <div className="max-w-7xl mx-auto px-6">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-3xl font-bold">Available Micro-Skills</h3>
                <button className="bg-blue-700 text-white px-5 py-2 rounded-xl hover:bg-blue-800">View All</button>
              </div>
              <div className="grid md:grid-cols-3 gap-6">
                {skills.slice(0, 3).map((skill, index) => <SkillCard key={index} skill={skill} />)}
              </div>
            </div>
          </section>

          <section className="bg-blue-50 py-12">
            <div className="max-w-7xl mx-auto px-6">
              <h3 className="text-3xl font-bold mb-8 text-center">Accessibility Features</h3>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow text-center"><h4 className="font-bold mb-2">High Contrast</h4><p className="text-gray-600 text-sm">Easy-to-read colours for visibility.</p></div>
                <div className="bg-white p-6 rounded-2xl shadow text-center"><h4 className="font-bold mb-2">Responsive Design</h4><p className="text-gray-600 text-sm">Works across mobile and desktop devices.</p></div>
                <div className="bg-white p-6 rounded-2xl shadow text-center"><h4 className="font-bold mb-2">Keyboard Friendly</h4><p className="text-gray-600 text-sm">Supports keyboard navigation.</p></div>
                <div className="bg-white p-6 rounded-2xl shadow text-center"><h4 className="font-bold mb-2">Simple Navigation</h4><p className="text-gray-600 text-sm">Clear menus and labels for all users.</p></div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* COMMUNITY FEED PAGE */}
      {page === "community" && (
        <div className="max-w-5xl mx-auto px-6 py-12">
          <h2 className="text-4xl font-bold mb-2">Community Feed</h2>
          <p className="text-gray-500 mb-8">See what your peers are learning and achieving right now.</p>
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-blue-700 text-white p-6 rounded-2xl text-center"><p className="text-3xl font-bold">128</p><p className="text-sm opacity-80 mt-1">Active Students</p></div>
            <div className="bg-green-600 text-white p-6 rounded-2xl text-center"><p className="text-3xl font-bold">342</p><p className="text-sm opacity-80 mt-1">Sessions Completed</p></div>
            <div className="bg-purple-600 text-white p-6 rounded-2xl text-center"><p className="text-3xl font-bold">56</p><p className="text-sm opacity-80 mt-1">Skills Available</p></div>
          </div>
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-10">
            <h3 className="text-2xl font-bold mb-6">Recent Activity</h3>
            <div className="space-y-4">
              {communityFeed.map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 border rounded-2xl hover:bg-gray-50 transition">
                  <span className="text-2xl">{item.icon}</span>
                  <div className="flex-1">
                    <p className="font-semibold text-gray-800"><span className="text-blue-700">{item.user}</span> {item.action} <span className="text-green-700">"{item.skill}"</span></p>
                    <p className="text-xs text-gray-400 mt-1">{item.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-2xl font-bold mb-6">Top Rated Hosts This Week 🏆</h3>
            <div className="space-y-4">
              {Object.values(hostProfiles).map((host, i) => (
                <div key={i} className="flex items-center justify-between p-4 border rounded-2xl hover:bg-gray-50 transition">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full ${host.color} text-white flex items-center justify-center font-bold text-lg`}>{host.initials}</div>
                    <div><p className="font-semibold">{host.name}</p><p className="text-sm text-gray-500">{host.sessions} sessions completed</p></div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-yellow-500 font-bold">{host.rating}</span>
                    <button onClick={() => openProfile(host.name)} className="bg-blue-700 text-white px-4 py-2 rounded-xl text-sm hover:bg-blue-800">View Profile</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* HOST PROFILE PAGE */}
      {page === "profile" && selectedHost && (
        <div className="max-w-3xl mx-auto px-6 py-12">
          <button onClick={() => setPage("home")} className="text-blue-700 font-semibold hover:underline mb-6 block">← Back</button>
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-6">
            <div className="flex items-center gap-6 mb-6">
              <div className={`w-20 h-20 rounded-full ${selectedHost.color} text-white flex items-center justify-center font-bold text-2xl`}>{selectedHost.initials}</div>
              <div>
                <h2 className="text-3xl font-bold">{selectedHost.name}</h2>
                <p className="text-yellow-500 font-semibold text-lg">{selectedHost.rating}</p>
                <span className="text-sm bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-semibold">{selectedHost.badge}</span>
              </div>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">{selectedHost.bio}</p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50 rounded-2xl p-4 text-center"><p className="text-3xl font-bold text-blue-700">{selectedHost.sessions}</p><p className="text-sm text-gray-500">Sessions Completed</p></div>
              <div className="bg-yellow-50 rounded-2xl p-4 text-center"><p className="text-3xl font-bold text-yellow-600">{selectedHost.rating}</p><p className="text-sm text-gray-500">Average Rating</p></div>
            </div>
            <h3 className="text-xl font-bold mb-3">Skills Offered</h3>
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedHost.skills.map((s, i) => <span key={i} className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">{s}</span>)}
            </div>
            <button onClick={() => setPage("messages")} className="w-full bg-blue-700 text-white py-3 rounded-xl hover:bg-blue-800 transition font-semibold">💬 Message {selectedHost.name}</button>
          </div>
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-2xl font-bold mb-6">Reviews ({selectedHost.reviews.length})</h3>
            <div className="space-y-4">
              {selectedHost.reviews.map((r, i) => (
                <div key={i} className="border rounded-2xl p-4">
                  <div className="flex justify-between items-center mb-2"><p className="font-semibold">{r.reviewer}</p><span className="text-yellow-500 font-bold">{r.rating}</span></div>
                  <p className="text-gray-500 text-sm">"{r.text}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SEARCH RESULTS PAGE */}
      {page === "search" && (
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="flex items-center gap-4 mb-8">
            <button onClick={() => setPage("home")} className="text-blue-700 font-semibold hover:underline">← Back</button>
            <h2 className="text-4xl font-bold">Search Results</h2>
            <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">{searchResults?.length} sessions found</span>
          </div>
          <div className="flex gap-3 mb-8 flex-wrap">
            {searchQuery && <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm">🔍 "{searchQuery}"</span>}
            {searchCategory && searchCategory !== "Select Category" && <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">📂 {searchCategory}</span>}
            {!searchQuery && (!searchCategory || searchCategory === "Select Category") && <span className="bg-gray-100 text-gray-500 px-3 py-1 rounded-full text-sm">Showing all sessions</span>}
          </div>
          {searchResults?.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl text-gray-400 mb-4">😕 No sessions found</p>
              <button onClick={() => setPage("home")} className="bg-blue-700 text-white px-6 py-3 rounded-xl hover:bg-blue-800">Back to Home</button>
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {searchResults?.map((skill, index) => <SkillCard key={index} skill={skill} />)}
            </div>
          )}
        </div>
      )}

      {/* BOOKING CONFIRMATION PAGE */}
      {page === "confirmation" && confirmedSession && (
        <div className="max-w-2xl mx-auto px-6 py-16">
          <div className="bg-white rounded-3xl shadow-2xl p-10 text-center">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"><span className="text-4xl">✅</span></div>
            <h2 className="text-3xl font-bold text-green-700 mb-2">Booking Confirmed!</h2>
            <p className="text-gray-500 mb-8">Your session has been successfully booked. See you there!</p>
            <div className="bg-gray-50 rounded-2xl p-6 text-left space-y-4 mb-8">
              <div className="flex justify-between border-b pb-3"><span className="text-gray-500 font-semibold">Skill</span><span className="font-bold">{confirmedSession.skill}</span></div>
              <div className="flex justify-between border-b pb-3"><span className="text-gray-500 font-semibold">Host</span><button onClick={() => openProfile(confirmedSession.host)} className="font-bold text-blue-700 hover:underline">{confirmedSession.host}</button></div>
              <div className="flex justify-between border-b pb-3"><span className="text-gray-500 font-semibold">Date</span><span className="font-bold">{confirmedSession.date}</span></div>
              <div className="flex justify-between border-b pb-3"><span className="text-gray-500 font-semibold">Time</span><span className="font-bold">{confirmedSession.time}</span></div>
              <div className="flex justify-between border-b pb-3"><span className="text-gray-500 font-semibold">Duration</span><span className="font-bold">15 Minutes</span></div>
              <div className="flex justify-between"><span className="text-gray-500 font-semibold">Status</span><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">Confirmed</span></div>
            </div>
            <div className="bg-blue-50 rounded-2xl p-4 mb-8">
              <p className="text-blue-700 font-semibold">🎉 You earned +10 points! Total: {points} pts</p>
            </div>
            <div className="flex gap-4 justify-center flex-wrap">
              <button onClick={() => setPage("dashboard")} className="bg-blue-700 text-white px-6 py-3 rounded-xl hover:bg-blue-800 transition">View Dashboard</button>
              <button onClick={() => setPage("messages")} className="bg-white border border-blue-700 text-blue-700 px-6 py-3 rounded-xl hover:bg-blue-50 transition">Message Host</button>
              <button onClick={() => setPage("home")} className="bg-gray-100 text-gray-700 px-6 py-3 rounded-xl hover:bg-gray-200 transition">Back to Home</button>
            </div>
          </div>
        </div>
      )}

      {/* DASHBOARD PAGE */}
      {page === "dashboard" && (
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="bg-blue-700 text-white rounded-3xl p-8 mb-10 flex justify-between items-center">
            <div>
              <h2 className="text-3xl font-bold mb-1">Welcome back, {userName}! 👋</h2>
              <p className="text-blue-100">You have {bookedSessions.length} upcoming session{bookedSessions.length !== 1 ? "s" : ""}. Keep learning!</p>
            </div>
            <div className="text-center bg-white bg-opacity-20 rounded-2xl px-6 py-4">
              <p className="text-sm font-semibold opacity-80">Your Points</p>
              <p className="text-4xl font-bold">{points}</p>
              <span className={`text-xs font-bold px-3 py-1 rounded-full mt-1 inline-block ${badge.color}`}>{badge.label}</span>
            </div>
          </div>
          <div className="grid md:grid-cols-4 gap-6 mb-10">
            <div className="bg-blue-700 text-white p-6 rounded-2xl shadow"><p className="text-sm font-semibold opacity-80">Sessions Booked</p><p className="text-4xl font-bold mt-2">{bookedSessions.length}</p></div>
            <div className="bg-yellow-400 text-black p-6 rounded-2xl shadow"><p className="text-sm font-semibold opacity-80">Average Rating</p><p className="text-4xl font-bold mt-2">4.9★</p></div>
            <div className="bg-green-600 text-white p-6 rounded-2xl shadow"><p className="text-sm font-semibold opacity-80">Points Earned</p><p className="text-4xl font-bold mt-2">{points}</p></div>
            <div className="bg-purple-600 text-white p-6 rounded-2xl shadow"><p className="text-sm font-semibold opacity-80">New Messages</p><p className="text-4xl font-bold mt-2">{messages.length}</p></div>
          </div>
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-10">
            <h3 className="text-2xl font-bold mb-4">Your Progress 🏆</h3>
            <p className="text-gray-500 mb-3">Next badge at 60 points — keep booking sessions!</p>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <div className="bg-blue-700 h-4 rounded-full transition-all duration-500" style={{ width: `${Math.min((points / 60) * 100, 100)}%` }}></div>
            </div>
            <div className="flex justify-between text-sm text-gray-500 mt-2"><span>0 pts</span><span className="text-blue-700 font-semibold">{points} pts</span><span>60 pts</span></div>
          </div>
          <div className="bg-white rounded-3xl shadow-xl p-8 mb-10">
            <h3 className="text-2xl font-bold mb-6">Upcoming Sessions</h3>
            {bookedSessions.length === 0 ? (
              <div className="text-center py-12 text-gray-400">
                <p className="text-xl">No sessions booked yet.</p>
                <button onClick={() => setPage("home")} className="mt-4 bg-blue-700 text-white px-6 py-3 rounded-xl hover:bg-blue-800">Browse Skills</button>
              </div>
            ) : (
              <table className="w-full text-left">
                <thead><tr className="border-b"><th className="pb-3 text-gray-500 font-semibold">Skill</th><th className="pb-3 text-gray-500 font-semibold">Host</th><th className="pb-3 text-gray-500 font-semibold">Date</th><th className="pb-3 text-gray-500 font-semibold">Time</th><th className="pb-3 text-gray-500 font-semibold">Status</th><th className="pb-3 text-gray-500 font-semibold">Action</th></tr></thead>
                <tbody>
                  {bookedSessions.map((s, i) => (
                    <tr key={i} className="border-b hover:bg-gray-50">
                      <td className="py-4 font-semibold">{s.skill}</td>
                      <td className="py-4"><button onClick={() => openProfile(s.host)} className="text-blue-700 hover:underline font-semibold">{s.host}</button></td>
                      <td className="py-4 text-gray-600">{s.date}</td>
                      <td className="py-4 text-gray-600">{s.time}</td>
                      <td className="py-4"><span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">{s.status}</span></td>
                      <td className="py-4"><button onClick={() => promptCancel(i)} className="text-red-500 font-semibold hover:underline">Cancel</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <h3 className="text-2xl font-bold mb-6">Your Ratings & Reviews</h3>
            <div className="space-y-4">
              <div className="border rounded-2xl p-4"><div className="flex justify-between items-center mb-2"><p className="font-semibold">Excel Shortcuts Session</p><span className="text-yellow-500 font-bold">5.0★</span></div><p className="text-gray-500 text-sm">"Very helpful and clear explanation. Learned so much in just 15 minutes!"</p></div>
              <div className="border rounded-2xl p-4"><div className="flex justify-between items-center mb-2"><p className="font-semibold">Java Basics Session</p><span className="text-yellow-500 font-bold">4.8★</span></div><p className="text-gray-500 text-sm">"Great session, very patient and knowledgeable."</p></div>
            </div>
          </div>
        </div>
      )}

      {/* MESSAGES PAGE */}
      {page === "messages" && (
        <div className="max-w-4xl mx-auto px-6 py-12">
          <h2 className="text-4xl font-bold mb-8">Messages</h2>
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="flex items-center gap-3 mb-6 pb-4 border-b">
              <div className="w-10 h-10 rounded-full bg-blue-700 text-white flex items-center justify-center font-bold">S</div>
              <div><p className="font-semibold">Sarah M.</p><p className="text-xs text-green-500">● Online</p></div>
              <button onClick={() => openProfile("Sarah M.")} className="ml-auto text-blue-700 text-sm hover:underline">View Profile</button>
            </div>
            <div className="space-y-4 mb-6 min-h-48 max-h-80 overflow-y-auto">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}>
                  <div className={`px-4 py-3 rounded-2xl max-w-xs text-sm ${msg.from === "me" ? "bg-blue-700 text-white" : "bg-gray-100 text-gray-800"}`}>{msg.text}</div>
                </div>
              ))}
            </div>
            <div className="flex gap-3">
              <input type="text" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMessage()} placeholder="Type a message..." className="flex-1 border rounded-xl p-3" />
              <button onClick={sendMessage} className="bg-blue-700 text-white px-6 rounded-xl hover:bg-blue-800">Send</button>
            </div>
          </div>
        </div>
      )}

      <footer className="bg-gray-900 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div><h4 className="text-2xl font-bold">SkillSwap</h4><p className="text-gray-400 text-sm">Empowering students through peer-to-peer learning.</p></div>
          <div className="flex gap-6 text-sm text-gray-300"><span>About</span><span>Accessibility</span><span>Support</span><span>Contact</span></div>
        </div>
      </footer>
    </div>
  );
}