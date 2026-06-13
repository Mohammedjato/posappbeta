"use client";

import { useState } from "react";
import { Search, ChevronDown, Home, Percent, BarChart2, Mail, Bell, Settings, X, ShoppingCart } from "lucide-react";
import { SAMPLE_DISHES } from "./data/dishes";
import FoodCard from "../components/FoodCard";
import CartPanel from "../components/CartPanel";
import PaymentModal from "../components/PaymentModal";
import DashboardView from "../components/DashboardView";
import SettingsView from "../components/SettingsView";
import MessagesView from "../components/MessagesView";
import { useCartStore } from "../store/useCartStore";

type ViewMode = "home" | "dashboard" | "settings" | "messages";

export default function HomePage() {
  const [viewMode, setViewMode] = useState<ViewMode>("home");
  const [activeTab, setActiveTab] = useState("hot-dishes");
  const [searchQuery, setSearchQuery] = useState("");
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [isMobileCartOpen, setIsMobileCartOpen] = useState(false);
  const isPaymentModalOpen = useCartStore((state) => state.isPaymentModalOpen);

  const tabs = [
    { id: "hot-dishes", label: "Hot Dishes" },
    { id: "cold-dishes", label: "Cold Dishes" },
    { id: "soup", label: "Soup" },
    { id: "grill", label: "Grill" },
    { id: "appetizer", label: "Appetizer" },
    { id: "dessert", label: "Dessert" },
  ];

  const filteredDishes = SAMPLE_DISHES.filter((dish) => {
    const matchesCategory = dish.category === activeTab;
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleLogoutConfirm = () => {
    setIsLogoutOpen(false);
    alert("Logged out successfully! Resetting workspace environment session...");
  };

  return (
    <main className="min-h-screen w-full bg-[#1F1D2B] flex flex-col lg:flex-row overflow-hidden relative">
      
      {isPaymentModalOpen && <PaymentModal />}

      {/* GLOBAL SESSION LOGOUT CONFIRMATION MODAL OVERLAY */}
      {isLogoutOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-[#252836] border border-[#393C49] rounded-2xl w-full max-w-sm p-6 shadow-2xl relative animate-in scale-in duration-150">
            <button 
              onClick={() => setIsLogoutOpen(false)}
              className="absolute right-4 top-4 p-1.5 rounded-lg text-[#ABBBC2] hover:bg-[#1F1D2B] hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
            
            <div className="flex flex-col items-center text-center mt-2">
              <div className="w-12 h-12 rounded-xl bg-[#EA7C69]/10 text-[#EA7C69] flex items-center justify-center mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 11 12 16 7" />
                  <line x1="21" y1="12" x2="11" y2="12" />
                </svg>
              </div>
              <h3 className="text-base font-bold text-white">Log Out of Workspace?</h3>
              <p className="text-xs text-[#ABBBC2] mt-2 max-w-[250px] leading-relaxed">
                Are you sure you want to end your terminal system session? Any active order values will be cleared.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 mt-6">
              <button 
                onClick={() => setIsLogoutOpen(false)}
                className="w-full py-3 border border-[#393C49] hover:bg-[#1F1D2B] text-white rounded-xl text-xs font-bold transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleLogoutConfirm}
                className="w-full py-3 bg-[#EA7C69] hover:bg-[#EA7C69]/90 text-white rounded-xl text-xs font-bold shadow-lg shadow-[#EA7C69]/20 transition-all active:scale-95"
              >
                Confirm Log Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 1. ADAPTIVE NAVIGATION SIDEBAR (Left column on large screens, bottom navigation on mobile/tablet) */}
      <nav className="w-full lg:w-[104px] h-[72px] lg:h-full bg-[#1F1D2B] flex lg:flex-col items-center justify-between px-4 py-2 lg:py-6 lg:px-0 border-t lg:border-t-0 border-b lg:border-b-0 lg:border-r border-[#393C49] shrink-0 order-2 lg:order-1 z-40 fixed bottom-0 left-0 right-0 lg:sticky lg:top-0 select-none">
        <div className="flex lg:flex-col items-center justify-around lg:justify-start gap-1 lg:gap-2 w-full">
          
          {/* Brand Logo Container (Hidden on small screens to conserve vertical bar space) */}
          <div className="hidden lg:block p-3 bg-[#EA7C69]/10 rounded-xl text-[#EA7C69] mb-4 hover:scale-105 transition-transform cursor-pointer">
            <div className="w-9 h-9 bg-[#252836] rounded-xl flex items-center justify-center font-bold text-lg text-[#EA7C69] shadow-md">
              <span className="text-[#EA7C69]">⚡</span>
            </div>
          </div>
          
          {/* Menu Home View */}
          <div className="flex justify-center relative py-1 lg:py-2.5 w-14 lg:w-full">
            {viewMode === "home" && <div className="absolute bottom-0 lg:bottom-0 lg:top-0 right-0 left-0 lg:left-auto lg:w-2 h-1 lg:h-auto bg-[#EA7C69] rounded-t-xl lg:rounded-t-none lg:rounded-l-xl" />}
            <button 
              onClick={() => setViewMode("home")}
              className={`p-3 rounded-xl transition-all active:scale-95 ${viewMode === "home" ? "bg-[#EA7C69] text-white shadow-lg shadow-[#EA7C69]/30" : "text-[#EA7C69] bg-transparent hover:bg-[#252836]"}`}
            >
              <Home className="w-5 h-5 stroke-[2.5]" />
            </button>
          </div>

          {/* Analytics Dashboard */}
          <div className="flex justify-center relative py-1 lg:py-2 w-14 lg:w-full">
            {viewMode === "dashboard" && <div className="absolute bottom-0 lg:bottom-0 lg:top-0 right-0 left-0 lg:left-auto lg:w-2 h-1 lg:h-auto bg-[#EA7C69] rounded-t-xl lg:rounded-t-none lg:rounded-l-xl" />}
            <button 
              onClick={() => setViewMode("dashboard")}
              className={`p-3 rounded-xl transition-all active:scale-95 ${viewMode === "dashboard" ? "bg-[#EA7C69] text-white shadow-lg shadow-[#EA7C69]/30" : "text-[#EA7C69] bg-transparent hover:bg-[#252836]"}`}
            >
              <BarChart2 className="w-5 h-5 stroke-[2]" />
            </button>
          </div>

          {/* Customer Messages Channel */}
          <div className="flex justify-center relative py-1 lg:py-2 w-14 lg:w-full">
            {viewMode === "messages" && <div className="absolute bottom-0 lg:bottom-0 lg:top-0 right-0 left-0 lg:left-auto lg:w-2 h-1 lg:h-auto bg-[#EA7C69] rounded-t-xl lg:rounded-t-none lg:rounded-l-xl" />}
            <button 
              onClick={() => setViewMode("messages")}
              className={`p-3 rounded-xl transition-all active:scale-95 ${viewMode === "messages" ? "bg-[#EA7C69] text-white shadow-lg shadow-[#EA7C69]/30" : "text-[#EA7C69] bg-transparent hover:bg-[#252836]"}`}
            >
              <Mail className="w-5 h-5 stroke-[2]" />
            </button>
          </div>

          {/* Settings Suite Workspace */}
          <div className="flex justify-center relative py-1 lg:py-2 w-14 lg:w-full">
            {viewMode === "settings" && <div className="absolute bottom-0 lg:bottom-0 lg:top-0 right-0 left-0 lg:left-auto lg:w-2 h-1 lg:h-auto bg-[#EA7C69] rounded-t-xl lg:rounded-t-none lg:rounded-l-xl" />}
            <button 
              onClick={() => setViewMode("settings")}
              className={`p-3 rounded-xl transition-all active:scale-95 ${viewMode === "settings" ? "bg-[#EA7C69] text-white shadow-lg shadow-[#EA7C69]/30" : "text-[#EA7C69] bg-transparent hover:bg-[#252836]"}`}
            >
              <Settings className="w-5 h-5 stroke-[2]" />
            </button>
          </div>

        </div>

        {/* Global Exit Operational Action Button */}
        <div className="flex lg:w-full justify-center pb-1 lg:pb-2 w-14">
          <button 
            onClick={() => setIsLogoutOpen(true)}
            className="p-3 text-[#EA7C69] bg-transparent hover:bg-red-500/10 rounded-xl transition-all duration-200 active:scale-95 group flex items-center justify-center"
            title="Log Out"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="w-5 h-5 opacity-70 group-hover:opacity-100 transition-opacity"
            >
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 11 12 16 7" />
              <line x1="21" y1="12" x2="11" y2="12" />
            </svg>
          </button>
        </div>
      </nav>

      {/* 2. DYNAMIC WORKSPACE PORT VIEWPORTS LAYER */}
      <div className="flex-1 h-[calc(100vh-72px)] lg:h-full overflow-hidden flex flex-col lg:flex-row order-1 lg:order-2">
        {viewMode === "home" ? (
          <>
            {/* MAIN FOOD CARD DISPLAY GRID PANEL */}
            <div className="flex-1 px-4 sm:px-6 lg:px-8 py-6 flex flex-col gap-6 bg-[#1F1D2B] h-full overflow-y-auto scrollbar-none pb-24 lg:pb-6">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-2 shrink-0">
                <div>
                  <h1 className="text-2xl font-bold text-white tracking-tight">Jaegar Resto</h1>
                  <p className="text-xs text-[#ABBBC2] mt-1">Tuesday, 2 Feb 2021</p>
                </div>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-[#ABBBC2] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input 
                    type="text" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search for food, coffee, etc..."
                    className="w-full bg-[#252836] border border-[#393C49] rounded-lg py-2.5 pl-10 pr-4 text-xs text-white placeholder:text-[#ABBBC2] focus:outline-none focus:border-[#EA7C69] transition-colors"
                  />
                </div>
              </div>

              {/* Sub-Category Slider Strip */}
              <div className="border-b border-[#393C49]/40 flex items-center gap-6 sm:gap-8 overflow-x-auto scrollbar-none shrink-0 fallback-touch">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSearchQuery("");
                    }}
                    className={`text-xs font-semibold pb-3 relative transition-colors whitespace-nowrap ${
                      activeTab === tab.id ? "text-[#EA7C69]" : "text-[#ABBBC2] hover:text-white"
                    }`}
                  >
                    {tab.label}
                    {activeTab === tab.id && (
                      <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#EA7C69] rounded-full" />
                    )}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between shrink-0">
                <h2 className="text-base font-bold text-white">Choose Dishes</h2>
                <div className="flex items-center gap-2">
                  <button className="bg-[#252836] border border-[#393C49] rounded-lg px-3 py-2 text-xs font-medium flex items-center gap-2 text-white hover:bg-[#1F1D2B] transition-colors">
                    Dine In <ChevronDown className="w-4 h-4 text-[#ABBBC2]" />
                  </button>
                  {/* Mobile floating checkout button to slide-up drawer */}
                  <button 
                    onClick={() => setIsMobileCartOpen(true)}
                    className="lg:hidden p-2 bg-[#EA7C69] text-white rounded-lg relative hover:bg-[#EA7C69]/90 transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* RESPONSIVE SCROLLABLE DISH GRID */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-6 gap-y-16 pt-8 pb-12 overflow-y-auto scrollbar-none">
                {filteredDishes.map((dish) => (
                  <FoodCard key={dish.id} dish={dish} />
                ))}
                {filteredDishes.length === 0 && (
                  <div className="col-span-full text-center text-xs text-[#ABBBC2] py-16">No dishes match your parameters.</div>
                )}
              </div>
            </div>

            {/* STATIC RIGHT CHECKOUT SUMMARY PANEL FOR DESKTOP (Hidden on mobile/tablet screens) */}
            <div className="hidden lg:flex w-[409px] bg-[#1F1D2B] border-l border-[#393C49] p-6 flex-col h-full shrink-0">
              <CartPanel />
            </div>

            {/* SLIDE-UP BOTTOM SHEET CART DRAWER FOR MOBILE & TABLETS */}
            {isMobileCartOpen && (
              <div className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex flex-col justify-end animate-in fade-in duration-200">
                <div className="bg-[#1F1D2B] border-t border-[#393C49] rounded-t-2xl max-h-[85vh] flex flex-col p-4 relative animate-in slide-in-from-bottom duration-200">
                  <button 
                    onClick={() => setIsMobileCartOpen(false)}
                    className="absolute right-4 top-4 p-1.5 rounded-lg text-[#ABBBC2] bg-[#252836] border border-[#393C49] hover:text-white transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="overflow-y-auto mt-6 flex-1 pr-1 pb-6">
                    <CartPanel />
                  </div>
                </div>
              </div>
            )}
          </>
        ) : viewMode === "dashboard" ? (
          <DashboardView />
        ) : viewMode === "messages" ? (
          <MessagesView />
        ) : (
          <SettingsView />
        )}
      </div>

    </main>
  );
}