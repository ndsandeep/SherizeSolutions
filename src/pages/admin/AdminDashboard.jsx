import { useState, useEffect } from "react";
import { dataService } from "@/admin_services/dataService";
import { toast } from "sonner";
import { LayoutDashboard, Users, Briefcase, BarChart3, LogOut, CheckCircle2, Lock, ArrowRight, Plus, Trash2, Image, Eye, EyeOff, FolderKanban } from "lucide-react";
import { auth, storage } from "@/config/firebase";
import { signInWithEmailAndPassword, signOut, onAuthStateChanged } from "firebase/auth";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setIsAuthenticated(!!user);
      setIsAuthChecking(false);
    });
    return () => unsubscribe();
  }, []);

  const [activeTab, setActiveTab] = useState("stats");
  const [stats, setStats] = useState([]);
  const [roles, setRoles] = useState([]);
  const [services, setServices] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [whyChoose, setWhyChoose] = useState([]);
  const [empowerment, setEmpowerment] = useState([]);
  const [contact, setContact] = useState({});
  const [social, setSocial] = useState({});
  const [aboutSpecialties, setAboutSpecialties] = useState([]);
  const [careerPerks, setCareerPerks] = useState([]);
  const [portfolio, setPortfolio] = useState({ websites: [], webApps: [], mobileApps: [] });
  const [portfolioSection, setPortfolioSection] = useState("websites");

  useEffect(() => {
    if (!isAuthenticated) return;

    const loadAll = () => {
      setStats(dataService.getStats() || []);
      setRoles(dataService.getRoles() || []);
      setServices(dataService.getServices() || []);
      setGallery(dataService.getGallery() || []);
      setTestimonials(dataService.getTestimonials() || []);
      setWhyChoose(dataService.getWhyChoose() || []);
      setEmpowerment(dataService.getEmpowerment() || []);
      setContact(dataService.getContact() || {});
      setSocial(dataService.getSocial() || {});
      setAboutSpecialties(dataService.getAboutSpecialties() || []);
      setCareerPerks(dataService.getCareerPerks() || []);
      setPortfolio(dataService.getPortfolio() || { websites: [], webApps: [], mobileApps: [] });
    };

    loadAll();
    window.addEventListener("sherize_data_updated", loadAll);
    return () => window.removeEventListener("sherize_data_updated", loadAll);
  }, [isAuthenticated]);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoggingIn(true);
    try {
      // Use standard Firebase auth instead of dummy login
      await signInWithEmailAndPassword(auth, email, password);
      toast.success("Welcome back, Admin!");
    } catch (error) {
      toast.error("Invalid credentials. Try Again");
      console.error(error);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      toast.info("Logged out successfully");
    } catch (error) {
      toast.error("Error logging out");
    }
  };

    // --- FIREBASE STORAGE UPLOAD (with compressed image fallback) ---
  const compressImageToDataUrl = (file, maxWidth = 1200, quality = 0.78) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error("Could not read image file"));
      reader.onload = () => {
        const img = new window.Image();
        img.onerror = () => reject(new Error("Invalid image file"));
        img.onload = () => {
          const scale = Math.min(1, maxWidth / Math.max(img.width, 1));
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });

  const uploadToFirebaseStorage = async (file) => {
    const fileExtension = file.name.split('.').pop();
    const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExtension}`;
    const storageRef = ref(storage, `uploads/${fileName}`);

    const withTimeout = (promise, ms) =>
      Promise.race([
        promise,
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('storage/timeout')), ms),
        ),
      ]);

    try {
      const snapshot = await withTimeout(uploadBytes(storageRef, file), 4500);
      const downloadURL = await getDownloadURL(snapshot.ref);
      return downloadURL;
    } catch (error) {
      console.warn('Firebase Storage Upload failed/timed out, using image fallback:', error);
      if (file.type && file.type.startsWith('image/')) {
        return await compressImageToDataUrl(file);
      }
      throw error;
    }
  };

  const handleImageUpload = async (e, type, index, field, updaterFunction) => {
    const file = e.target.files[0];
    if (!file) return;

    const toastId = toast.loading('Uploading file...');
    try {
      const url = await uploadToFirebaseStorage(file);
      updaterFunction(index, field, url);
      toast.success('File uploaded successfully!', { id: toastId });
    } catch (error) {
      toast.error(`Failed to upload file: ${error?.code || error?.message || "Unknown error"}`, { id: toastId });
    }
  };

  const saveSection = async (setter, data, successMessage) => {
    try {
      await setter(data);
      toast.success(successMessage);
    } catch (error) {
      toast.error(`Failed to save: ${error?.code || error?.message || "Check permissions or connection."}`);
    }
  };

  // --- STATS CRUD ---
  const updateStat = (i, field, val) => {
    setStats(stats.map((item, idx) => (idx === i ? { ...item, [field]: val } : item)));
  };
  const addStat = () => setStats([...stats, { id: Date.now().toString(), v: 0, s: "", label: "New Stat" }]);
  const deleteStat = (index) => setStats(stats.filter((_, i) => i !== index));
  const handleSaveStats = () => saveSection(dataService.setStats, stats, "Stats updated successfully!");

  // --- ROLES CRUD ---
  const updateRole = (i, field, val) => {
    setRoles(roles.map((item, idx) => (idx === i ? { ...item, [field]: val } : item)));
  };
  const addRole = () =>
    setRoles([
      ...roles,
      {
        id: Date.now().toString(),
        title: "New Job Opening",
        company: "Sherize Solutions Private Limited",
        location: "Hyderabad",
        jobType: "Full-time",
        workMode: "Hybrid",
        workingHours: "10:00 AM – 7:00 PM",
        experience: "Freshers & Experienced",
        qualification: "12th pass / Any graduate",
        languages: "English, Telugu",
        skills: "",
        compensation: "",
        postedAt: "Hiring Now",
        careerPath: [],
        aboutUs: "",
        desc: "",
        responsibilities: [],
        requirements: [],
        offers: [],
        howToApply: "",
        applyLink: "HR@sherize.in",
        hrPhone: "7672073746",
      },
    ]);
  const deleteRole = (index) => setRoles(roles.filter((_, i) => i !== index));
  const handleSaveRoles = () => saveSection(dataService.setRoles, roles, "Open Roles updated successfully!");

  // --- SERVICES CRUD ---
  const updateService = (i, field, val) => {
    setServices(services.map((item, idx) => (idx === i ? { ...item, [field]: val } : item)));
  };
  const addService = () => setServices([...services, { id: Date.now().toString(), title: "New Service", desc: "", img: "" }]);
  const deleteService = (index) => setServices(services.filter((_, i) => i !== index));
  const handleSaveServices = () => saveSection(dataService.setServices, services, "Services updated successfully!");

  // --- GALLERY CRUD ---
  const updateGallery = (i, field, val) => {
    setGallery(gallery.map((item, idx) => (idx === i ? { ...item, [field]: val } : item)));
  };
  const addGallery = () => setGallery([...gallery, { id: Date.now().toString(), img: "", caption: "New photo" }]);
  const deleteGallery = async (index) => {
    const nextGallery = gallery.filter((_, i) => i !== index);
    setGallery(nextGallery);
    try {
      await dataService.setGallery(nextGallery);
      toast.success("Gallery item deleted and updated on website!");
    } catch (error) {
      toast.error(`Failed to delete from Firebase: ${error?.code || error?.message || "Unknown error"}`);
    }
  };
  const handleSaveGallery = () => saveSection(dataService.setGallery, gallery, "Gallery updated successfully!");

  // --- TESTIMONIALS CRUD ---
  const updateTestimonial = (i, field, val) => {
    setTestimonials(testimonials.map((item, idx) => (idx === i ? { ...item, [field]: val } : item)));
  };
  const addTestimonial = () => setTestimonials([...testimonials, { id: Date.now().toString(), quote: "New Quote", author: "Name", role: "Role", img: "" }]);
  const deleteTestimonial = (index) => setTestimonials(testimonials.filter((_, i) => i !== index));
  const handleSaveTestimonials = () => saveSection(dataService.setTestimonials, testimonials, "Testimonials updated successfully!");

  // --- WHY CHOOSE US CRUD ---
  const updateWhyChoose = (i, field, val) => {
    setWhyChoose(whyChoose.map((item, idx) => (idx === i ? { ...item, [field]: val } : item)));
  };
  const addWhyChoose = () => setWhyChoose([...whyChoose, { id: Date.now().toString(), title: "New Reason", desc: "" }]);
  const deleteWhyChoose = (index) => setWhyChoose(whyChoose.filter((_, i) => i !== index));
  const handleSaveWhyChoose = () => saveSection(dataService.setWhyChoose, whyChoose, "Why Choose Us updated successfully!");

  // --- EMPOWERMENT CRUD ---
  const updateEmpowerment = (i, field, val) => {
    setEmpowerment(empowerment.map((item, idx) => (idx === i ? { ...item, [field]: val } : item)));
  };
  const addEmpowerment = () => setEmpowerment([...empowerment, { id: Date.now().toString(), title: "New Feature", desc: "" }]);
  const deleteEmpowerment = (index) => setEmpowerment(empowerment.filter((_, i) => i !== index));
  const handleSaveEmpowerment = () => saveSection(dataService.setEmpowerment, empowerment, "Empowerment updated successfully!");

  // --- CONTACT & SOCIAL CRUD ---
  const updateContact = (field, val) => {
    setContact({ ...contact, [field]: val });
  };
  const updateSocial = (field, val) => {
    setSocial({ ...social, [field]: val });
  };
  const handleSaveContact = async () => {
    try {
      await dataService.setContact(contact);
      await dataService.setSocial(social);
      toast.success("Contact & social info updated successfully!");
    } catch (error) {
      toast.error("Failed to save changes to Firebase.");
    }
  };

  // --- ABOUT SPECIALTIES CRUD ---
  const updateAboutSpecialty = (i, field, val) => {
    setAboutSpecialties(aboutSpecialties.map((item, idx) => (idx === i ? { ...item, [field]: val } : item)));
  };
  const addAboutSpecialty = () => setAboutSpecialties([...aboutSpecialties, { id: Date.now().toString(), label: "New Specialty" }]);
  const deleteAboutSpecialty = (index) => setAboutSpecialties(aboutSpecialties.filter((_, i) => i !== index));
  const handleSaveAboutSpecialties = () => saveSection(dataService.setAboutSpecialties, aboutSpecialties, "Specialties updated successfully!");

  // --- CAREER PERKS CRUD ---
  const updateCareerPerk = (i, field, val) => {
    setCareerPerks(careerPerks.map((item, idx) => (idx === i ? { ...item, [field]: val } : item)));
  };
  const addCareerPerk = () => setCareerPerks([...careerPerks, { id: Date.now().toString(), label: "New Perk", desc: "" }]);
  const deleteCareerPerk = (index) => setCareerPerks(careerPerks.filter((_, i) => i !== index));
  const handleSaveCareerPerks = () => saveSection(dataService.setCareerPerks, careerPerks, "Career Perks updated successfully!");

  // --- PORTFOLIO CRUD ---
  const updatePortfolioItem = (section, i, field, val) => {
    setPortfolio((prev) => ({
      ...prev,
      [section]: (prev[section] || []).map((item, idx) =>
        idx === i ? { ...item, [field]: val } : item,
      ),
    }));
  };
  const uploadPortfolioImage = async (e, i) => {
    const file = e.target.files[0];
    if (!file) return;
    const toastId = toast.loading("Uploading project screenshot...");
    try {
      const url = await uploadToFirebaseStorage(file);
      updatePortfolioItem("websites", i, "imageUrl", url);
      toast.success("Screenshot uploaded! Click Save Changes to publish.", { id: toastId });
    } catch (error) {
      toast.error(`Failed to upload screenshot: ${error?.code || error?.message || "Unknown error"}`, { id: toastId });
    }
  };
  const addPortfolioWebsite = () => {
    const nextNum = String((portfolio.websites?.length || 0) + 1).padStart(2, "0");
    setPortfolio((prev) => ({
      ...prev,
      websites: [
        ...(prev.websites || []),
        {
          number: nextNum,
          name: "New Website Project",
          category: "Web Development",
          url: "https://",
          displayUrl: "",
          status: "Website Live",
          ctaLabel: "Visit Website",
          imageKey: "",
          imageUrl: "",
          objective: "",
          contributions: [],
          deliverables: ["Website Live"],
        },
      ],
    }));
  };
  const addPortfolioWebApp = () => {
    setPortfolio((prev) => ({
      ...prev,
      webApps: [
        ...(prev.webApps || []),
        {
          name: "New Web Application",
          url: "https://",
          displayUrl: "",
          status: "Live Product",
          description: "",
          modules: [],
        },
      ],
    }));
  };
  const addPortfolioMobileApp = () => {
    setPortfolio((prev) => ({
      ...prev,
      mobileApps: [
        ...(prev.mobileApps || []),
        {
          name: "New Mobile App",
          platform: "Mobile App",
          status: "In Progress",
          description: "",
          url: "",
        },
      ],
    }));
  };
  const deletePortfolioItem = async (section, index) => {
    const nextPortfolio = {
      ...portfolio,
      [section]: (portfolio[section] || []).filter((_, i) => i !== index),
    };
    setPortfolio(nextPortfolio);
    try {
      await dataService.setPortfolio(nextPortfolio);
      toast.success("Project deleted and updated on website!");
    } catch (error) {
      toast.error(`Failed to delete from Firebase: ${error?.code || error?.message || "Unknown error"}`);
    }
  };
  const handleSavePortfolio = () => saveSection(dataService.setPortfolio, portfolio, "Portfolio updated successfully!");


  if (isAuthChecking) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-white font-sans">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6 bg-white font-sans relative overflow-hidden">

        <form onSubmit={handleLogin} className="bg-white p-10 rounded-3xl w-full max-w-sm shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 relative z-10 animate-fade-up">
          <div className="flex justify-center mb-8">
            <div className="h-16 w-16 bg-blue-50 border border-blue-100 rounded-2xl flex items-center justify-center">
              <Lock className="text-blue-600 h-8 w-8" />
            </div>
          </div>
          <h1 className="text-3xl font-display font-bold text-gray-900 text-center mb-2 tracking-tight">Admin Portal</h1>
          <p className="text-gray-500 text-center mb-8 text-sm">Sign in to manage website content</p>

          <div className="space-y-8 mb-8 mt-4">
            <div className="relative">
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="peer w-full bg-transparent border-0 border-b-2 border-gray-200 px-0 py-2 text-gray-900 focus:border-blue-600 focus:ring-0 outline-none transition-colors placeholder-transparent"
                placeholder="Email Address"
                required
              />
              <label
                htmlFor="admin-email"
                className="absolute left-0 -top-3.5 text-xs text-blue-600 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-blue-600 font-medium pointer-events-none"
              >
                Email Address
              </label>
            </div>

            <div className="relative">
              <input
                id="admin-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="peer w-full bg-transparent border-0 border-b-2 border-gray-200 px-0 py-2 pr-10 text-gray-900 focus:border-blue-600 focus:ring-0 outline-none transition-colors placeholder-transparent"
                placeholder="Password"
                required
              />
              <label
                htmlFor="admin-password"
                className="absolute left-0 -top-3.5 text-xs text-blue-600 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-placeholder-shown:top-2 peer-focus:-top-3.5 peer-focus:text-xs peer-focus:text-blue-600 font-medium pointer-events-none"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-0 top-2 text-gray-400 hover:text-blue-600 focus:outline-none transition-colors"
                title={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
          </div>
          <button type="submit" disabled={isLoggingIn} className="w-full bg-blue-600 hover:bg-blue-700 hover:-translate-y-1 hover:shadow-blue-600/40 px-6 py-3.5 rounded-xl font-medium flex items-center justify-center gap-2 text-white transition-all duration-300 shadow-lg shadow-blue-600/20 disabled:opacity-70 disabled:hover:translate-y-0">
            {isLoggingIn ? "Signing In..." : "Sign In"} <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex flex-col">
      {/* Top Navbar */}
      <header className="bg-white border-b border-gray-200 h-16 flex items-center px-6 justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-md shadow-blue-600/20">
            <LayoutDashboard className="h-4 w-4 text-white" />
          </div>
          <h1 className="font-bold text-gray-900 text-xl tracking-tight">Sherize Admin</h1>
        </div>
        <button onClick={handleLogout} className="text-sm font-medium text-gray-500 hover:text-red-600 flex items-center gap-2 transition-colors">
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row max-w-[1600px] w-full mx-auto">

        {/* Sidebar */}
        <aside className="w-full lg:w-64 shrink-0 p-4 sm:p-6 border-b lg:border-b-0 border-gray-200 bg-white lg:bg-transparent lg:pr-0">
          <nav className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-4 lg:pb-0">
            <TabButton active={activeTab === 'stats'} onClick={() => setActiveTab('stats')} icon={BarChart3} label="Statistics" />
            <TabButton active={activeTab === 'roles'} onClick={() => setActiveTab('roles')} icon={Users} label="Open Roles" />
            <TabButton active={activeTab === 'services'} onClick={() => setActiveTab('services')} icon={Briefcase} label="Services" />
            <TabButton active={activeTab === 'portfolio'} onClick={() => setActiveTab('portfolio')} icon={FolderKanban} label="Portfolio" />
            <TabButton active={activeTab === 'gallery'} onClick={() => setActiveTab('gallery')} icon={Image} label="Gallery" />
            <TabButton active={activeTab === 'testimonials'} onClick={() => setActiveTab('testimonials')} icon={Users} label="Testimonials" />
            <TabButton active={activeTab === 'whyChoose'} onClick={() => setActiveTab('whyChoose')} icon={CheckCircle2} label="Why Choose Us" />
            <TabButton active={activeTab === 'empowerment'} onClick={() => setActiveTab('empowerment')} icon={CheckCircle2} label="Empowerment" />
            <TabButton active={activeTab === 'contact'} onClick={() => setActiveTab('contact')} icon={BarChart3} label="Contact Info" />
            <TabButton active={activeTab === 'aboutSpecialties'} onClick={() => setActiveTab('aboutSpecialties')} icon={Briefcase} label="Specialties" />
            <TabButton active={activeTab === 'careerPerks'} onClick={() => setActiveTab('careerPerks')} icon={CheckCircle2} label="Career Perks" />
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6 lg:p-10 lg:pl-12">

          {/* Header */}
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              {activeTab === 'stats' && "Manage Statistics"}
              {activeTab === 'roles' && "Manage Open Roles"}
              {activeTab === 'services' && "Manage Services"}
              {activeTab === 'portfolio' && "Manage Portfolio Projects"}
              {activeTab === 'gallery' && "Manage Gallery"}
              {activeTab === 'testimonials' && "Manage Testimonials"}
              {activeTab === 'whyChoose' && "Manage Why Choose Us"}
              {activeTab === 'empowerment' && "Manage Empowerment Features"}
              {activeTab === 'contact' && "Manage Contact Info"}
              {activeTab === 'aboutSpecialties' && "Manage About Specialties"}
              {activeTab === 'careerPerks' && "Manage Career Perks"}
            </h2>
            <p className="text-gray-500 mt-1">Click &quot;Save Changes&quot; to publish updates live to the website.</p>
          </div>

          {/* STATS */}
          {activeTab === 'stats' && (
            <div className="animate-in fade-in duration-300">
              <div className="grid md:grid-cols-2 gap-6">
                {stats.map((s, i) => (
                  <div key={s.id || i} className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm relative group">
                    <button onClick={() => deleteStat(i)} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete Stat">
                      <Trash2 className="h-4 w-4" />
                    </button>
                    <div className="flex gap-4 mb-4">
                      <div className="flex-1">
                        <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Value</label>
                        <input type="number" value={s.v} onChange={e => updateStat(i, 'v', Number(e.target.value))} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-lg font-medium focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                      </div>
                      <div className="w-1/3">
                        <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Suffix</label>
                        <input type="text" value={s.s} onChange={e => updateStat(i, 's', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-lg font-medium focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Label</label>
                      <input type="text" value={s.label} onChange={e => updateStat(i, 'label', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                  </div>
                ))}

                {/* Add New Button Card */}
                <button onClick={addStat} className="bg-blue-50/50 border-2 border-dashed border-blue-200 p-6 rounded-2xl flex flex-col items-center justify-center text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors min-h-[200px]">
                  <Plus className="h-8 w-8 mb-2" />
                  <span className="font-medium">Add New Statistic</span>
                </button>
              </div>

              <div className="mt-8 flex justify-end sticky bottom-6 z-10">
                <button onClick={handleSaveStats} className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-xl flex items-center gap-2 font-medium shadow-xl shadow-gray-900/20 transition-all">
                  <CheckCircle2 className="h-5 w-5" /> Save Changes
                </button>
              </div>
            </div>
          )}

          {/* ROLES */}
          {activeTab === 'roles' && (
            <div className="animate-in fade-in duration-300 space-y-6 pb-20">
              {roles.map((r, i) => (
                <div key={r.id || i} className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm relative group space-y-5">
                  <div className="flex items-center justify-between border-b border-gray-100 pb-4">
                    <h3 className="font-semibold text-gray-900 text-lg">{r.title || "Untitled Job"}</h3>
                    <button onClick={() => deleteRole(i)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete Role">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Role Title</label>
                      <input type="text" value={r.title || ""} onChange={e => updateRole(i, 'title', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 font-medium focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Company</label>
                      <input type="text" value={r.company || ""} onChange={e => updateRole(i, 'company', e.target.value)} placeholder="Sherize Solutions Private Limited" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Location</label>
                      <input type="text" value={r.location || ""} onChange={e => updateRole(i, 'location', e.target.value)} placeholder="e.g. Hyderabad / Remote" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Job Type</label>
                      <input type="text" value={r.jobType || ""} onChange={e => updateRole(i, 'jobType', e.target.value)} placeholder="e.g. Full-time (Internship + Full-time)" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Work Mode</label>
                      <input type="text" value={r.workMode || ""} onChange={e => updateRole(i, 'workMode', e.target.value)} placeholder="e.g. Hybrid (with regular reporting)" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Shift / Working Hours</label>
                      <input type="text" value={r.workingHours || ""} onChange={e => updateRole(i, 'workingHours', e.target.value)} placeholder="e.g. 10:00 AM – 7:00 PM (1-hour break)" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Experience</label>
                      <input type="text" value={r.experience || ""} onChange={e => updateRole(i, 'experience', e.target.value)} placeholder="e.g. Freshers & Experienced" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Qualification</label>
                      <input type="text" value={r.qualification || ""} onChange={e => updateRole(i, 'qualification', e.target.value)} placeholder="e.g. 12th pass / Any graduate" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Languages</label>
                      <input type="text" value={r.languages || ""} onChange={e => updateRole(i, 'languages', e.target.value)} placeholder="e.g. Telugu and English (Hindi is a plus)" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Required Skills</label>
                      <input type="text" value={r.skills || ""} onChange={e => updateRole(i, 'skills', e.target.value)} placeholder="e.g. CRM, Excel, Typing" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Compensation / Package</label>
                      <input type="text" value={r.compensation || ""} onChange={e => updateRole(i, 'compensation', e.target.value)} placeholder="e.g. 3 LPA after internship + incentives" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Posted Date / Badge</label>
                      <input type="text" value={r.postedAt || ""} onChange={e => updateRole(i, 'postedAt', e.target.value)} placeholder="e.g. Hiring Now or Nov 20, 2026" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Apply Link / HR Email</label>
                      <input type="text" value={r.applyLink || ""} onChange={e => updateRole(i, 'applyLink', e.target.value)} placeholder="e.g. HR@sherize.in or https://..." className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">HR Phone</label>
                      <input type="text" value={r.hrPhone || ""} onChange={e => updateRole(i, 'hrPhone', e.target.value)} placeholder="e.g. 7672073746" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">How to Apply Note</label>
                      <input type="text" value={r.howToApply || ""} onChange={e => updateRole(i, 'howToApply', e.target.value)} placeholder='e.g. Click "Apply Now", fill in your details...' className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Job Description PDF (Upload PDF or Paste URL)</label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="file"
                        accept="application/pdf"
                        onChange={(e) => handleImageUpload(e, 'role', i, 'jdPdfUrl', updateRole)}
                        className="w-full sm:w-1/2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                      />
                      <input
                        type="text"
                        value={r.jdPdfUrl || ""}
                        onChange={e => updateRole(i, 'jdPdfUrl', e.target.value)}
                        placeholder="Or paste JD PDF URL..."
                        className="w-full sm:w-1/2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Job Summary / Description (Preview)</label>
                      <textarea value={r.desc || ""} onChange={e => updateRole(i, 'desc', e.target.value)} rows="3" placeholder="Enter job summary shown when expanded..." className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-y transition-all" />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">About Us (Full View)</label>
                      <textarea value={r.aboutUs || ""} onChange={e => updateRole(i, 'aboutUs', e.target.value)} rows="3" placeholder="About the company & team for this role..." className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-y transition-all" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Internship + Full-time Path (one per line)</label>
                      <textarea
                        value={Array.isArray(r.careerPath) ? r.careerPath.join("\n") : (r.careerPath || "")}
                        onChange={e => updateRole(i, 'careerPath', e.target.value.split("\n"))}
                        rows="3"
                        placeholder={"Internship: 6 months\nAfter the internship: Full-time role with a 3 LPA package\nIncentives: Performance incentives based on the client project"}
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-y transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Roles &amp; Responsibilities (one per line)</label>
                      <textarea
                        value={Array.isArray(r.responsibilities) ? r.responsibilities.join("\n") : (r.responsibilities || "")}
                        onChange={e => updateRole(i, 'responsibilities', e.target.value.split("\n"))}
                        rows="4"
                        placeholder="Handle inbound and outbound customer calls professionally..."
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-y transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Requirements (one per line)</label>
                      <textarea
                        value={Array.isArray(r.requirements) ? r.requirements.join("\n") : (r.requirements || "")}
                        onChange={e => updateRole(i, 'requirements', e.target.value.split("\n"))}
                        rows="4"
                        placeholder="Good communication and listening skills..."
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-y transition-all"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">What We Offer (one per line)</label>
                      <textarea
                        value={Array.isArray(r.offers) ? r.offers.join("\n") : (r.offers || "")}
                        onChange={e => updateRole(i, 'offers', e.target.value.split("\n"))}
                        rows="4"
                        placeholder="Fixed day shift with no night shifts..."
                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-y transition-all"
                      />
                    </div>
                  </div>
                </div>
              ))}

              <button onClick={addRole} className="w-full bg-blue-50/50 border-2 border-dashed border-blue-200 p-6 rounded-2xl flex flex-col items-center justify-center text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors">
                <Plus className="h-6 w-6 mb-1" />
                <span className="font-medium">Add New Role</span>
              </button>

              <div className="mt-8 flex justify-end sticky bottom-6 z-10">
                <button onClick={handleSaveRoles} className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-xl flex items-center gap-2 font-medium shadow-xl shadow-gray-900/20 transition-all">
                  <CheckCircle2 className="h-5 w-5" /> Save Changes
                </button>
              </div>
            </div>
          )}

          {/* SERVICES */}
          {activeTab === 'services' && (
            <div className="animate-in fade-in duration-300 space-y-6 pb-20">
              {services.map((s, i) => (
                <div key={s.id || i} className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm relative group flex flex-col md:flex-row gap-6">
                  <div className="absolute top-4 right-4 md:static md:w-auto shrink-0 md:mt-6">
                    <button onClick={() => deleteService(i)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete Service">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="w-full md:w-1/3">
                    <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Service Title</label>
                    <input type="text" value={s.title} onChange={e => updateService(i, 'title', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 font-medium focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all mb-4" />

                    <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Image URL</label>
                    <div className="flex gap-2"><input type="file" accept="image/*,video/*" onChange={(e) => handleImageUpload(e, 'service', i, 'img', updateService)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" /><input type="text" value={s.img || ""} onChange={e => updateService(i, 'img', e.target.value)} placeholder="Or paste URL..." className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" /></div>
                  </div>
                  <div className="w-full md:flex-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Description</label>
                    <textarea value={s.desc} onChange={e => updateService(i, 'desc', e.target.value)} rows="5" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none transition-all" />
                  </div>
                </div>
              ))}

              <button onClick={addService} className="w-full bg-blue-50/50 border-2 border-dashed border-blue-200 p-6 rounded-2xl flex flex-col items-center justify-center text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors">
                <Plus className="h-6 w-6 mb-1" />
                <span className="font-medium">Add New Service</span>
              </button>

              <div className="mt-8 flex justify-end sticky bottom-6 z-10">
                <button onClick={handleSaveServices} className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-xl flex items-center gap-2 font-medium shadow-xl shadow-gray-900/20 transition-all">
                  <CheckCircle2 className="h-5 w-5" /> Save Changes
                </button>
              </div>
            </div>
          )}
          {/* PORTFOLIO */}
          {activeTab === 'portfolio' && (
            <div className="animate-in fade-in duration-300 space-y-6 pb-20">
              <div className="flex flex-wrap gap-2">
                {[
                  { id: "websites", label: `Website Projects (${portfolio.websites?.length || 0})` },
                  { id: "webApps", label: `Web Apps (${portfolio.webApps?.length || 0})` },
                  { id: "mobileApps", label: `Mobile Apps (${portfolio.mobileApps?.length || 0})` },
                ].map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setPortfolioSection(sec.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                      portfolioSection === sec.id
                        ? "bg-blue-600 text-white shadow-sm"
                        : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    {sec.label}
                  </button>
                ))}
              </div>

              {portfolioSection === "websites" && (
                <div className="space-y-6">
                  {(portfolio.websites || []).map((p, i) => (
                    <div key={p.number + "-" + i} className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm space-y-4">
                      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                        <h3 className="font-semibold text-gray-900">{p.number ? `#${p.number} ` : ""}{p.name || "Untitled Website"}</h3>
                        <button onClick={() => deletePortfolioItem("websites", i)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete Project">
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Project Number</label>
                          <input type="text" value={p.number || ""} onChange={e => updatePortfolioItem("websites", i, "number", e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Project Name</label>
                          <input type="text" value={p.name || ""} onChange={e => updatePortfolioItem("websites", i, "name", e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium text-gray-900 outline-none focus:border-blue-500" />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Category</label>
                          <input type="text" value={p.category || ""} onChange={e => updatePortfolioItem("websites", i, "category", e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Live URL</label>
                          <input type="text" value={p.url || ""} onChange={e => updatePortfolioItem("websites", i, "url", e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Display URL</label>
                          <input type="text" value={p.displayUrl || ""} onChange={e => updatePortfolioItem("websites", i, "displayUrl", e.target.value)} placeholder="e.g. example.com" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Status</label>
                          <input type="text" value={p.status || ""} onChange={e => updatePortfolioItem("websites", i, "status", e.target.value)} placeholder="Website Live" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Button Label</label>
                          <input type="text" value={p.ctaLabel || ""} onChange={e => updatePortfolioItem("websites", i, "ctaLabel", e.target.value)} placeholder="Visit Website" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                        </div>
                        <div className="md:col-span-2">
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Project Screenshot (Upload or URL)</label>
                          <div className="flex gap-2">
                            <input type="file" accept="image/*" onChange={e => uploadPortfolioImage(e, i)} className="w-1/2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none" />
                            <input type="text" value={p.imageUrl || ""} onChange={e => updatePortfolioItem("websites", i, "imageUrl", e.target.value)} placeholder="Or paste image URL..." className="w-1/2 bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                          </div>
                          {p.imageUrl && (
                            <div className="mt-2 h-24 w-44 rounded-lg overflow-hidden border border-gray-200">
                              <img src={p.imageUrl} alt={p.name || "Project preview"} className="w-full h-full object-cover" />
                            </div>
                          )}
                        </div>
                      </div>

                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Objective / Summary</label>
                        <textarea value={p.objective || ""} onChange={e => updatePortfolioItem("websites", i, "objective", e.target.value)} rows="2" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Contributions (one per line)</label>
                          <textarea
                            value={Array.isArray(p.contributions) ? p.contributions.join("\n") : (p.contributions || "")}
                            onChange={e => updatePortfolioItem("websites", i, "contributions", e.target.value.split("\n"))}
                            rows="3"
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Deliverables / Tags (comma-separated)</label>
                          <input
                            type="text"
                            value={Array.isArray(p.deliverables) ? p.deliverables.join(", ") : (p.deliverables || "")}
                            onChange={e => updatePortfolioItem("websites", i, "deliverables", e.target.value.split(",").map(s => s.trim()).filter(Boolean))}
                            className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                  <button onClick={addPortfolioWebsite} className="w-full bg-blue-50/50 border-2 border-dashed border-blue-200 p-6 rounded-2xl flex flex-col items-center justify-center text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors">
                    <Plus className="h-6 w-6 mb-1" />
                    <span className="font-medium">Add Website Project</span>
                  </button>
                </div>
              )}

              {portfolioSection === "webApps" && (
                <div className="space-y-6">
                  {(portfolio.webApps || []).map((app, i) => (
                    <div key={i} className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm space-y-4">
                      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                        <h3 className="font-semibold text-gray-900">{app.name || "Untitled Web App"}</h3>
                        <button onClick={() => deletePortfolioItem("webApps", i)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete Web App">
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">App Name</label>
                          <input type="text" value={app.name || ""} onChange={e => updatePortfolioItem("webApps", i, "name", e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium text-gray-900 outline-none focus:border-blue-500" />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Status</label>
                          <input type="text" value={app.status || ""} onChange={e => updatePortfolioItem("webApps", i, "status", e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">URL</label>
                          <input type="text" value={app.url || ""} onChange={e => updatePortfolioItem("webApps", i, "url", e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Display URL</label>
                          <input type="text" value={app.displayUrl || ""} onChange={e => updatePortfolioItem("webApps", i, "displayUrl", e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                        </div>
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Description</label>
                        <textarea value={app.description || ""} onChange={e => updatePortfolioItem("webApps", i, "description", e.target.value)} rows="2" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Modules / Features (one per line)</label>
                        <textarea
                          value={Array.isArray(app.modules) ? app.modules.join("\n") : (app.modules || "")}
                          onChange={e => updatePortfolioItem("webApps", i, "modules", e.target.value.split("\n"))}
                          rows="4"
                          className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500"
                        />
                      </div>
                    </div>
                  ))}
                  <button onClick={addPortfolioWebApp} className="w-full bg-blue-50/50 border-2 border-dashed border-blue-200 p-6 rounded-2xl flex flex-col items-center justify-center text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors">
                    <Plus className="h-6 w-6 mb-1" />
                    <span className="font-medium">Add Web App Project</span>
                  </button>
                </div>
              )}

              {portfolioSection === "mobileApps" && (
                <div className="space-y-6">
                  {(portfolio.mobileApps || []).map((app, i) => (
                    <div key={i} className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm space-y-4">
                      <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                        <h3 className="font-semibold text-gray-900">{app.name || "Untitled Mobile App"}</h3>
                        <button onClick={() => deletePortfolioItem("mobileApps", i)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete Mobile App">
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">App Name</label>
                          <input type="text" value={app.name || ""} onChange={e => updatePortfolioItem("mobileApps", i, "name", e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm font-medium text-gray-900 outline-none focus:border-blue-500" />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Platform</label>
                          <input type="text" value={app.platform || ""} onChange={e => updatePortfolioItem("mobileApps", i, "platform", e.target.value)} placeholder="Android (Google Play)" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Status</label>
                          <input type="text" value={app.status || ""} onChange={e => updatePortfolioItem("mobileApps", i, "status", e.target.value)} placeholder="Live / In Progress" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                        </div>
                        <div>
                          <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Store / App URL (Optional)</label>
                          <input type="text" value={app.url || ""} onChange={e => updatePortfolioItem("mobileApps", i, "url", e.target.value)} placeholder="https://play.google.com/..." className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                        </div>
                      </div>
                      <div>
                        <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Description</label>
                        <textarea value={app.description || ""} onChange={e => updatePortfolioItem("mobileApps", i, "description", e.target.value)} rows="2" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-sm text-gray-900 outline-none focus:border-blue-500" />
                      </div>
                    </div>
                  ))}
                  <button onClick={addPortfolioMobileApp} className="w-full bg-blue-50/50 border-2 border-dashed border-blue-200 p-6 rounded-2xl flex flex-col items-center justify-center text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors">
                    <Plus className="h-6 w-6 mb-1" />
                    <span className="font-medium">Add Mobile App Project</span>
                  </button>
                </div>
              )}

              <div className="mt-8 flex justify-end sticky bottom-6 z-10">
                <button onClick={handleSavePortfolio} className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-xl flex items-center gap-2 font-medium shadow-xl shadow-gray-900/20 transition-all">
                  <CheckCircle2 className="h-5 w-5" /> Save Changes
                </button>
              </div>
            </div>
          )}

          {/* GALLERY */}
          {activeTab === 'gallery' && (
            <div className="animate-in fade-in duration-300 space-y-6 pb-20">
              {gallery.map((g, i) => (
                <div key={g.id || i} className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm relative group flex flex-col md:flex-row gap-6">
                  <div className="absolute top-4 right-4 md:static md:w-auto shrink-0 md:mt-6">
                    <button onClick={() => deleteGallery(i)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete Image">
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  <div className="w-full md:w-1/3">
                    <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Image / Video URL</label>
                    <div className="flex gap-2 mb-4"><input type="file" accept="image/*,video/*" onChange={(e) => handleImageUpload(e, 'gallery', i, 'img', updateGallery)} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" /><input type="text" value={g.img || ""} onChange={e => updateGallery(i, 'img', e.target.value)} placeholder="Or paste URL..." className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all" /></div>
                    {g.img && (
                      <div className="w-full h-32 rounded-lg overflow-hidden border border-gray-200">
                        {g.img.match(/\.(mp4|webm|ogg)$/i) ? (
                          <video src={g.img} muted loop autoPlay playsInline className="w-full h-full object-cover" />
                        ) : (
                          <img src={g.img} alt="Preview" className="w-full h-full object-cover" />
                        )}
                      </div>
                    )}
                  </div>
                  <div className="w-full md:flex-1">
                    <label className="text-[10px] uppercase tracking-wider text-gray-500 font-semibold mb-1 block">Caption</label>
                    <textarea value={g.caption} onChange={e => updateGallery(i, 'caption', e.target.value)} rows="5" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-2 text-gray-900 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none resize-none transition-all" />
                  </div>
                </div>
              ))}

              <button onClick={addGallery} className="w-full bg-blue-50/50 border-2 border-dashed border-blue-200 p-6 rounded-2xl flex flex-col items-center justify-center text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors">
                <Plus className="h-6 w-6 mb-1" />
                <span className="font-medium">Add New Photo</span>
              </button>

              <div className="mt-8 flex justify-end sticky bottom-6 z-10">
                <button onClick={handleSaveGallery} className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-xl flex items-center gap-2 font-medium shadow-xl shadow-gray-900/20 transition-all">
                  <CheckCircle2 className="h-5 w-5" /> Save Changes
                </button>
              </div>
            </div>
          )}
          {/* TESTIMONIALS */}
          {activeTab === 'testimonials' && (
            <div className="animate-in fade-in duration-300">
              <div className="grid lg:grid-cols-2 gap-6">
                {testimonials.map((t, i) => (
                  <div key={t.id || i} className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm relative group">
                    <button onClick={() => deleteTestimonial(i)} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete Testimonial">
                      <Trash2 className="h-4 w-4" />
                    </button>

                    <div className="space-y-4">
                      <div>
                        <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Author</label>
                        <input type="text" value={t.author} onChange={e => updateTestimonial(i, 'author', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                      </div>
                      <div>
                        <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Role</label>
                        <input type="text" value={t.role} onChange={e => updateTestimonial(i, 'role', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                      </div>
                      <div>
                        <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Image URL</label>
                        <div className="flex gap-2"><input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'testimonial', i, 'img', updateTestimonial)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" /><input type="text" value={t.img || ""} onChange={e => updateTestimonial(i, 'img', e.target.value)} placeholder="Or paste URL..." className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" /></div>
                      </div>
                      <div>
                        <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Quote</label>
                        <textarea value={t.quote} onChange={e => updateTestimonial(i, 'quote', e.target.value)} rows="3" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button onClick={addTestimonial} className="w-full bg-blue-50/50 border-2 border-dashed border-blue-200 p-6 rounded-2xl flex flex-col items-center justify-center text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors mt-6">
                <Plus className="h-6 w-6 mb-1" />
                <span className="font-medium">Add New Testimonial</span>
              </button>

              <div className="mt-8 flex justify-end sticky bottom-6 z-10">
                <button onClick={handleSaveTestimonials} className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-xl flex items-center gap-2 font-medium shadow-xl shadow-gray-900/20 transition-all">
                  <CheckCircle2 className="h-5 w-5" /> Save Changes
                </button>
              </div>
            </div>
          )}

          {/* WHY CHOOSE US */}
          {activeTab === 'whyChoose' && (
            <div className="animate-in fade-in duration-300">
              <div className="grid lg:grid-cols-2 gap-6">
                {whyChoose.map((w, i) => (
                  <div key={w.id || i} className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm relative group">
                    <button onClick={() => deleteWhyChoose(i)} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                      <Trash2 className="h-4 w-4" />
                    </button>

                    <div className="space-y-4">
                      <div>
                        <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Title</label>
                        <input type="text" value={w.title} onChange={e => updateWhyChoose(i, 'title', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                      </div>
                      <div>
                        <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Description</label>
                        <textarea value={w.desc} onChange={e => updateWhyChoose(i, 'desc', e.target.value)} rows="2" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button onClick={addWhyChoose} className="w-full bg-blue-50/50 border-2 border-dashed border-blue-200 p-6 rounded-2xl flex flex-col items-center justify-center text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors mt-6">
                <Plus className="h-6 w-6 mb-1" />
                <span className="font-medium">Add New Reason</span>
              </button>

              <div className="mt-8 flex justify-end sticky bottom-6 z-10">
                <button onClick={handleSaveWhyChoose} className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-xl flex items-center gap-2 font-medium shadow-xl shadow-gray-900/20 transition-all">
                  <CheckCircle2 className="h-5 w-5" /> Save Changes
                </button>
              </div>
            </div>
          )}

          {/* EMPOWERMENT */}
          {activeTab === 'empowerment' && (
            <div className="animate-in fade-in duration-300">
              <div className="grid lg:grid-cols-2 gap-6">
                {empowerment.map((e, i) => (
                  <div key={e.id || i} className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm relative group">
                    <button onClick={() => deleteEmpowerment(i)} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                      <Trash2 className="h-4 w-4" />
                    </button>

                    <div className="space-y-4">
                      <div>
                        <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Title</label>
                        <input type="text" value={e.title} onChange={ev => updateEmpowerment(i, 'title', ev.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                      </div>
                      <div>
                        <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Description</label>
                        <textarea value={e.desc} onChange={ev => updateEmpowerment(i, 'desc', ev.target.value)} rows="2" className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button onClick={addEmpowerment} className="w-full bg-blue-50/50 border-2 border-dashed border-blue-200 p-6 rounded-2xl flex flex-col items-center justify-center text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors mt-6">
                <Plus className="h-6 w-6 mb-1" />
                <span className="font-medium">Add New Feature</span>
              </button>

              <div className="mt-8 flex justify-end sticky bottom-6 z-10">
                <button onClick={handleSaveEmpowerment} className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-xl flex items-center gap-2 font-medium shadow-xl shadow-gray-900/20 transition-all">
                  <CheckCircle2 className="h-5 w-5" /> Save Changes
                </button>
              </div>
            </div>
          )}

          {/* ABOUT SPECIALTIES */}
          {activeTab === 'aboutSpecialties' && (
            <div className="animate-in fade-in duration-300">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {aboutSpecialties.map((s, i) => (
                  <div key={s.id || i} className="bg-white border border-gray-200 p-4 rounded-xl shadow-sm relative flex items-center gap-4 group">
                    <input type="text" value={s.label} onChange={e => updateAboutSpecialty(i, 'label', e.target.value)} className="flex-1 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                    <button onClick={() => deleteAboutSpecialty(i)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              <button onClick={addAboutSpecialty} className="w-full bg-blue-50/50 border-2 border-dashed border-blue-200 p-4 rounded-xl flex flex-col items-center justify-center text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors mt-6">
                <Plus className="h-5 w-5 mb-1" />
                <span className="font-medium text-sm">Add New Specialty</span>
              </button>

              <div className="mt-8 flex justify-end sticky bottom-6 z-10">
                <button onClick={handleSaveAboutSpecialties} className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-xl flex items-center gap-2 font-medium shadow-xl shadow-gray-900/20 transition-all">
                  <CheckCircle2 className="h-5 w-5" /> Save Changes
                </button>
              </div>
            </div>
          )}

          {/* CAREER PERKS */}
          {activeTab === 'careerPerks' && (
            <div className="animate-in fade-in duration-300">
              <div className="grid lg:grid-cols-2 gap-6">
                {careerPerks.map((p, i) => (
                  <div key={p.id || i} className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm relative group">
                    <button onClick={() => deleteCareerPerk(i)} className="absolute top-4 right-4 p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Delete">
                      <Trash2 className="h-4 w-4" />
                    </button>

                    <div className="space-y-4">
                      <div>
                        <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Title</label>
                        <input type="text" value={p.label || p.title || ""} onChange={e => updateCareerPerk(i, 'label', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                      </div>
                      <div>
                        <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Description</label>
                        <input type="text" value={p.desc} onChange={e => updateCareerPerk(i, 'desc', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <button onClick={addCareerPerk} className="w-full bg-blue-50/50 border-2 border-dashed border-blue-200 p-6 rounded-2xl flex flex-col items-center justify-center text-blue-600 hover:bg-blue-50 hover:border-blue-300 transition-colors mt-6">
                <Plus className="h-6 w-6 mb-1" />
                <span className="font-medium">Add New Perk</span>
              </button>

              <div className="mt-8 flex justify-end sticky bottom-6 z-10">
                <button onClick={handleSaveCareerPerks} className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-xl flex items-center gap-2 font-medium shadow-xl shadow-gray-900/20 transition-all">
                  <CheckCircle2 className="h-5 w-5" /> Save Changes
                </button>
              </div>
            </div>
          )}

          {/* CONTACT INFO */}
          {activeTab === 'contact' && (
            <div className="animate-in fade-in duration-300">
              <div className="bg-white border border-gray-200 p-6 rounded-2xl shadow-sm max-w-2xl">
                <div className="space-y-4">
                  <div>
                    <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Email</label>
                    <input type="text" value={contact.email} onChange={e => updateContact('email', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Phone</label>
                    <input type="text" value={contact.phone} onChange={e => updateContact('phone', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Address</label>
                    <input type="text" value={contact.address} onChange={e => updateContact('address', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Map Link (Google Maps URL)</label>
                    <input type="text" value={contact.mapUrl || ""} onChange={e => updateContact('mapUrl', e.target.value)} placeholder="https://maps.app.goo.gl/..." className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Instagram URL</label>
                    <input type="text" value={social.instagram || ""} onChange={e => updateSocial('instagram', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">WhatsApp URL</label>
                    <input type="text" value={contact.whatsapp || ""} onChange={e => updateContact('whatsapp', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">Facebook URL</label>
                    <input type="text" value={social.facebook || ""} onChange={e => updateSocial('facebook', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                  </div>
                  <div>
                    <label className="text-xs uppercase text-gray-400 font-semibold mb-1 block">LinkedIn URL</label>
                    <input type="text" value={social.linkedin || ""} onChange={e => updateSocial('linkedin', e.target.value)} className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-900 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none" />
                  </div>
                </div>
              </div>

              <div className="mt-8 flex justify-start sticky bottom-6 z-10">
                <button onClick={handleSaveContact} className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-xl flex items-center gap-2 font-medium shadow-xl shadow-gray-900/20 transition-all">
                  <CheckCircle2 className="h-5 w-5" /> Save Changes
                </button>
              </div>
            </div>
          )}

        </main>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, icon: Icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-3 px-5 py-3.5 rounded-xl transition-all whitespace-nowrap shrink-0 text-left ${active
        ? "bg-blue-50 text-blue-700 font-semibold"
        : "text-gray-500 hover:bg-gray-50 hover:text-gray-900 font-medium"
        }`}
    >
      <Icon className="h-5 w-5" />
      <span className="text-sm">{label}</span>
    </button>
  );
}



