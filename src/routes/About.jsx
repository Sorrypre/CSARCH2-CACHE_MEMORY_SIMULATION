import React, { useEffect, useRef, useState } from "react";
import ProfileName from "../components/ProfileName";
import FadeIn from "../components/FadeIn";

// Member Assets import
import DomPic from "../assets/profiles/DomPic.jpg";
import JorammPic from "../assets/profiles/JorammPic.jpg";
import JenselPic from "../assets/profiles/JenselPic.jpg";
import RhaiPic from "../assets/profiles/RhaiPic.png";
import MartinaPic from "../assets/profiles/MartinaPic.jpeg";

// Diagram Assets import (replace with your actual filenames)
import WhatIsTheProjectPic from "../assets/WhatIsTheProjectPic.jpg"
import WhyAreWeDoingThisPic from "../assets/WhyAreWeDoingThisPic.jpg"

const TEAM_MEMBERS = [
    { image: DomPic, name: "Sofron Dominic Casihan" },
    { image: JorammPic, name: "Joramm Dela Torre" },
    { image: JenselPic, name: "Jensel Espada" },
    { image: RhaiPic, name: "Rhaizza Legaspi" },
    { image: MartinaPic, name: "Martina Raymundo" },
];

export default function AboutPage() {
    return (
        <main className="flex-1 max-w-5xl mx-auto w-full px-6 py-10 space-y-16">
            {/* Section 1: Who We Are */}
            <FadeIn>
                <section className="text-center">
                    <h2 className="text-xl font-bold tracking-wide text-shadow-grey mb-8">
                        WHO ARE WE?
                    </h2>

                    {/* Carousel: the team list is rendered twice so the loop has no gap */}
                    <div className="carousel-viewport">
                        <div className="carousel-track">
                            {[...TEAM_MEMBERS, ...TEAM_MEMBERS].map((member, idx) => (
                                <div
                                    key={idx}
                                    className="carousel-item"
                                    aria-hidden={idx >= TEAM_MEMBERS.length} // hide the copy from screen readers
                                >
                                    <ProfileName
                                        name={member.name}
                                        image={member.image}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            </FadeIn>

            {/* Section 2: What Is This Project (fades in after the profiles) */}
            <FadeIn delay={600}>
                <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className="h-52 rounded-lg bg-floral-white-800 border border-shadow-grey-900 overflow-hidden flex items-center justify-center">
                        <img
                            src={WhatIsTheProjectPic}
                            alt="4-Way Block-Set Associative Cache Architecture Diagram"
                            className="w-full h-full object-contain"
                        />
                    </div>
                    <div className="space-y-3">
                        <h3 className="text-lg font-bold text-shadow-grey">
                            WHAT IS THIS PROJECT?
                        </h3>
                        <p className="text-sm text-shadow-grey-600 leading-relaxed">
                            This project is an interactive web-based Cache Memory Simulator designed to model and compare 4-Way Block-Set Associative (BSA) caching using Least Recently Used (LRU) and Most Recently Used (MRU) replacement policies. 
                            Built around a 1024-block main memory architecture, the simulator lets users configure cache block counts, block sizes, and read policies (Load-through vs. Non-load-through) across Sequential, Mid-Repeat, and Random access patterns. 
                            Through a live 4-way visual cache grid, step-by-step animation controls, detailed trace logs, and real-time performance metrics (hit/miss rates, total access time, and average memory access time), the system illustrates how replacement policies affect cache efficiency.
                        </p>
                    </div>
                </section>
            </FadeIn>

            {/* Section 3: Why Are We Doing This */}
            <FadeIn>
                <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                    <div className="space-y-3 order-2 md:order-1">
                        <h3 className="text-lg font-bold text-shadow-grey">
                            WHY ARE WE DOING THIS?
                        </h3>
                        <p className="text-sm text-shadow-grey-600 leading-relaxed">
                            Developed as our machine project for CSARCH2, this simulator is built to bridge the gap between theoretical computer architecture and hands-on intuition. 
                            Concepts like 4-Way Block-Set Associative mapping, read policies, and the behavioral trade-offs between LRU and MRU replacement can feel abstract when studied only through static formulas and manual trace tables. 
                            By turning memory block accesses, evictions, and timing calculations into an interactive, step-by-step visual experience, we aim to help fellow students experiment freely and see how cache design directly impacts system performance.
                        </p>
                    </div>
                    <div className="h-52 rounded-lg bg-floral-white-800 border border-shadow-grey-900 overflow-hidden flex items-center justify-center order-1 md:order-2">
                        <img
                            src={WhyAreWeDoingThisPic}
                            alt="Interactive Cache Simulation Learning Concept"
                            className="w-full h-full object-contain"
                        />
                    </div>
                </section>
            </FadeIn>
        </main>
    );
}