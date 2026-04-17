/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { ChefHat, ScanBarcode, UtensilsCrossed } from "lucide-react";
import { IngredientScanner } from "@/src/components/IngredientScanner";
import { BarcodeScanner } from "@/src/components/BarcodeScanner";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [activeTab, setActiveTab] = useState<"fridge" | "barcode">("fridge");

  return (
    <div className="min-h-screen bg-[#FDFCFB] text-[#1A1A1A] font-sans selection:bg-primary/20">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary/20">
              <ChefHat className="text-white w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight">Fridge Chef</h1>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Professional AI Assistant</p>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a href="#" className="text-primary hover:opacity-80 transition-opacity">Home</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">My Recipes</a>
            <a href="#" className="text-muted-foreground hover:text-primary transition-colors">Pantry</a>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-8"
        >
          <div className="text-center space-y-2">
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">What's for dinner?</h2>
            <p className="text-muted-foreground">Snap a photo of your ingredients or scan a barcode for info.</p>
          </div>

          <div className="w-full">
            <div className="flex p-1 bg-muted rounded-xl mb-6">
              <button 
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-lg transition-all ${
                  activeTab === "fridge" 
                    ? "bg-white shadow-sm text-primary" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => setActiveTab("fridge")}
              >
                <UtensilsCrossed className="w-4 h-4" />
                Fridge Chef
              </button>
              <button 
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-lg transition-all ${
                  activeTab === "barcode" 
                    ? "bg-white shadow-sm text-primary" 
                    : "text-muted-foreground hover:text-foreground"
                }`}
                onClick={() => setActiveTab("barcode")}
              >
                <ScanBarcode className="w-4 h-4" />
                Nutrition Scanner
              </button>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, x: activeTab === "fridge" ? -10 : 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: activeTab === "fridge" ? 10 : -10 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === "fridge" ? <IngredientScanner /> : <BarcodeScanner />}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </main>

      {/* Footer */}
      <footer className="mt-20 border-t py-12 bg-muted/30">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2 mb-4">
            <ChefHat className="text-muted-foreground w-5 h-5" />
            <span className="font-bold text-muted-foreground">Fridge Chef</span>
          </div>
          <p className="text-sm text-muted-foreground">
            Powered by Gemini AI. Your personal professional chef in your pocket.
          </p>
        </div>
      </footer>
    </div>
  );
}


