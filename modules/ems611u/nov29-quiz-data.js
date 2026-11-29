window.NOV29_QUIZZES=[
  {
    "id": "w9-quiz-1",
    "number": 1,
    "prompt": "A designer uses a “rubber engine” in the early sizing studies. This means that…",
    "options": [
      "The engine is made of composite materials",
      "An existing engine is used and the range becomes the fallout",
      "The engine thrust is reduced to save weight",
      "The engine can be scaled to whatever thrust the sizing requires, keeping T /W at the value performance needs"
    ],
    "answer": "D",
    "explanation": "The engine can be scaled to whatever thrust the sizing requires, keeping T /W at the value performance needs. A rubber engine is a not-yet-designed engine that can be “stretched” to any thrust. T /W is held fixed, so the aircraft meets both range and performance, and the result tells the engine company what to build.",
    "source": "sizingQuiz",
    "page": 1,
    "solution": "sizingQuizSolutions",
    "solutionPage": 1,
    "note": "",
    "reference": null
  },
  {
    "id": "w9-quiz-2",
    "number": 2,
    "prompt": "Why must the take-off weight W0 be found by iteration?",
    "options": [
      "Because the fuel fraction depends on the payload",
      "Because the empty-weight fraction itself depends on W0",
      "Because the mission has more than one cruise segment",
      "Because the crew weight is unknown"
    ],
    "answer": "B",
    "explanation": "Because the empty-weight fraction itself depends on W0. We/W0 comes from a statistical equation that contains W0. You must guess W0, compute We/W0, compute a new W0, and repeat until they agree.",
    "source": "sizingQuiz",
    "page": 1,
    "solution": "sizingQuizSolutions",
    "solutionPage": 1,
    "note": "",
    "reference": null
  },
  {
    "id": "w9-quiz-3",
    "number": 3,
    "prompt": "In the empty-weight equation for a jet transport, the exponent on W0 is negative (−0.13). What does this tell you?",
    "options": [
      "Larger aircraft have a smaller empty-weight fraction",
      "Larger aircraft have a larger empty-weight fraction",
      "Empty weight does not depend on size",
      "The empty weight decreases as the aircraft gets heavier"
    ],
    "answer": "A",
    "explanation": "Larger aircraft have a smaller empty-weight fraction. The sign gives the direction: as W0 grows, We/W0 falls. Big aircraft carry relatively less structure per pound of take-off weight. (The empty weight itself still increases.)",
    "source": "sizingQuiz",
    "page": 1,
    "solution": "sizingQuizSolutions",
    "solutionPage": 1,
    "note": "",
    "reference": null
  },
  {
    "id": "w9-quiz-4",
    "number": 4,
    "prompt": "In the same equation the exponent on aspect ratio is positive. Why does a higher aspect ratio increase the empty-weight fraction?",
    "options": [
      "A longer, thinner wing needs more structure to carry the same lift",
      "A higher aspect ratio adds fuel volume",
      "A higher aspect ratio increases the cruise speed",
      "A higher aspect ratio reduces the wing area"
    ],
    "answer": "A",
    "explanation": "A longer, thinner wing needs more structure to carry the same lift. A longer span means a larger root bending moment, so a heavier spar for the same lift. Aero- dynamics gains (less induced drag) are traded against this weight.",
    "source": "sizingQuiz",
    "page": 1,
    "solution": "sizingQuizSolutions",
    "solutionPage": 1,
    "note": "",
    "reference": null
  },
  {
    "id": "w9-quiz-5",
    "number": 5,
    "prompt": "The fuel fraction is Wf/W0 = 1.06 (1 − Wx/W0). What does the factor 1.06 account for?",
    "options": [
      "Fuel for engine start only",
      "The fuel used for the climb",
      "A safety factor on the payload",
      "Reserve and trapped (unusable) fuel"
    ],
    "answer": "D",
    "explanation": "Reserve and trapped (unusable) fuel. About 5% reserve fuel plus about 1% trapped fuel that cannot be pumped out of the tanks.",
    "source": "sizingQuiz",
    "page": 1,
    "solution": "sizingQuizSolutions",
    "solutionPage": 1,
    "note": "",
    "reference": null
  },
  {
    "id": "w9-quiz-6",
    "number": 6,
    "prompt": "If a 1,000 nmi range is doubled to 2,000 nmi, the cruise fuel…",
    "options": [
      "Exactly doubles",
      "More than doubles, because the aircraft is heavier",
      "Less than doubles, because the aircraft gets lighter as it burns fuel",
      "Stays the same"
    ],
    "answer": "C",
    "explanation": "Less than doubles, because the aircraft gets lighter as it burns fuel. The cruise fraction is e−x, and doubling the range squares it. For example 0.92 becomes 0.846: the fuel burned rises from 8% to 15.4%, less than double, because the aircraft burns fuel and gets lighter as it flies.",
    "source": "sizingQuiz",
    "page": 1,
    "solution": "sizingQuizSolutions",
    "solutionPage": 1,
    "note": "",
    "reference": null
  },
  {
    "id": "w9-quiz-7",
    "number": 7,
    "prompt": "Using W₃/W₂ = exp[−RC/(V L/D)], with R = 1,000 nmi, C = 0.5 hr⁻¹, V = 400 kt and L/D = 15, what is W₃/W₂?",
    "options": [
      "0.82",
      "0.88",
      "0.92",
      "0.97"
    ],
    "answer": "C",
    "explanation": "0.92. R/V = 1000/400 = 2.5 hr, so RC/(V L/D) = 2.5 × 0.5/15 = 0.0833 and e−0.0833 = 0.920. Keeping R/V in hours matches C in 1/hr.",
    "source": "sizingQuiz",
    "page": 2,
    "solution": "sizingQuizSolutions",
    "solutionPage": 1,
    "note": "",
    "reference": null
  },
  {
    "id": "w9-quiz-8",
    "number": 8,
    "prompt": "When calculating L/D for the cruise segment, which wing loading should be used?",
    "options": [
      "The take-off wing loading W0/S",
      "The landing wing loading",
      "The wing loading for best L/D, regardless of weight",
      "The actual wing loading at that point in the mission, e.g. about 0.955 W0/S at the start of cruise"
    ],
    "answer": "D",
    "explanation": "The actual wing loading at that point in the mission, e.g. about 0.955 W0/S at the start of cruise. Drag depends on the lift needed at that moment, so the weight at the start of the segment is used. Fuel already burned in take-off and climb lowers it to about 0.955 of the take-off value.",
    "source": "sizingQuiz",
    "page": 2,
    "solution": "sizingQuizSolutions",
    "solutionPage": 2,
    "note": "",
    "reference": null
  },
  {
    "id": "w9-quiz-9",
    "number": 9,
    "prompt": "Why does a jet loiter at its best L/D?",
    "options": [
      "Best L/D is the fastest speed",
      "Loiter counts time, and best L/D means least drag, so least thrust and least fuel per hour",
      "Best L/D gives the maximum range",
      "It reduces the stall speed"
    ],
    "answer": "B",
    "explanation": "Loiter counts time, and best L/D means least drag, so least thrust and least fuel per hour. For a jet, fuel flow follows thrust, and thrust equals drag. Minimum drag (best L/D) therefore gives minimum fuel per hour, which is what matters when only time counts.",
    "source": "sizingQuiz",
    "page": 2,
    "solution": "sizingQuizSolutions",
    "solutionPage": 2,
    "note": "",
    "reference": null
  },
  {
    "id": "w9-quiz-10",
    "number": 10,
    "prompt": "Using W₀ = (Wcrew + Wpayload)/(1 − Wf/W₀ − We/W₀), with crew + payload = 20,000 lb, Wf/W₀ = 0.25 and We/W₀ = 0.50, what is W₀?",
    "options": [
      "40,000 lb",
      "60,000 lb",
      "80,000 lb",
      "100,000 lb"
    ],
    "answer": "C",
    "explanation": "80,000 lb. W0 = 20,000/(1 − 0.25 − 0.50) = 20,000/0.25 = 80,000 lb. A small change in either fraction changes the denominator a lot, which is why sizing is so sensitive to fuel and empty weight.",
    "source": "sizingQuiz",
    "page": 2,
    "solution": "sizingQuizSolutions",
    "solutionPage": 2,
    "note": "",
    "reference": null
  },
  {
    "id": "w9-quiz-11",
    "number": 11,
    "prompt": "Why can the simple sizing equation not be used for a mission that drops a payload?",
    "options": [
      "Because the drop changes the weight without burning fuel, so (1−Wx/W0) no longer equals the fuel used",
      "Because dropped payload makes the aircraft heavier",
      "Because the empty-weight equation does not apply",
      "Because the mission must then be flown at sea level"
    ],
    "answer": "A",
    "explanation": "Because the drop changes the weight without burning fuel, so (1 − Wx/W0) no longer equals the fuel used. Without a drop, all weight lost is fuel, so the fuel is 1 − Wx/W0. With a drop, weight leaves the aircraft without being burned, so the fuel of each segment must be calculated and summed, and W0 found from the full weight build-up.",
    "source": "sizingQuiz",
    "page": 2,
    "solution": "sizingQuizSolutions",
    "solutionPage": 2,
    "note": "",
    "reference": null
  },
  {
    "id": "w9-quiz-12",
    "number": 12,
    "prompt": "An aircraft must use an existing engine, and the required range must be met. What becomes the “fallout”?",
    "options": [
      "The payload",
      "The take-off weight is fixed by the engine thrust",
      "The T /W , and so the performance, which must then be checked",
      "The empty-weight fraction"
    ],
    "answer": "C",
    "explanation": "The T /W , and so the performance, which must then be checked. With range fixed, the fuel sets W0; the engine thrust is fixed, so T /W = NT /W0 falls out. If the resulting climb, take-off or turn performance is not acceptable, the engine or the requirement must change.",
    "source": "sizingQuiz",
    "page": 2,
    "solution": "sizingQuizSolutions",
    "solutionPage": 2,
    "note": "",
    "reference": null
  },
  {
    "id": "w9-quiz-13",
    "number": 13,
    "prompt": "A twin-engine design needs T /W = 0.30, and the engines give 20,000 lb each. Using W0 = NT /(T /W ), the take-off weight is about…",
    "options": [
      "66,700 lb",
      "100,000 lb",
      "200,000 lb",
      "133,300 lb"
    ],
    "answer": "D",
    "explanation": "133,300 lb. W0 = 2 × 20,000/0.30 = 133,300 lb. With range allowed to vary, the mission range is then adjusted until the sizing equation gives this weight.",
    "source": "sizingQuiz",
    "page": 3,
    "solution": "sizingQuizSolutions",
    "solutionPage": 2,
    "note": "",
    "reference": null
  },
  {
    "id": "w9-quiz-14",
    "number": 14,
    "prompt": "Why is the horizontal tail sized in proportion to the wing mean chord, but the vertical tail to the wing span?",
    "options": [
      "Because the horizontal tail is always larger",
      "Because the pitching moments it balances scale with the wing chord, while the yawing moments scale with the span",
      "Because the vertical tail is further from the wing",
      "Because the span is easier to measure"
    ],
    "answer": "B",
    "explanation": "Because the pitching moments it balances scale with the wing chord, while the yawing moments scale with the span. The tail’s job is to balance the wing’s moments. Pitching moments depend on the chord (a moment arm along the aircraft), yawing moments on the span (an arm across it). Dividing by these makes the volume coefficients non-dimensional and similar across aircraft.",
    "source": "sizingQuiz",
    "page": 3,
    "solution": "sizingQuizSolutions",
    "solutionPage": 2,
    "note": "",
    "reference": null
  },
  {
    "id": "w9-quiz-15",
    "number": 15,
    "prompt": "For the same tail volume coefficient, what happens to the required tail area if the tail moment arm is made longer?",
    "options": [
      "It increases",
      "It decreases",
      "It stays the same",
      "It depends on the aspect ratio only"
    ],
    "answer": "B",
    "explanation": "It decreases. Tail effect is area × arm. A longer arm gives the same moment with less area, so SHT and SV T fall in proportion to 1/L.",
    "source": "sizingQuiz",
    "page": 3,
    "solution": "sizingQuizSolutions",
    "solutionPage": 2,
    "note": "",
    "reference": null
  },
  {
    "id": "w9-quiz-16",
    "number": 16,
    "prompt": "At high speed, a large aileron deflection twists the wing so much that the aircraft rolls the wrong way. This is called…",
    "options": [
      "Aileron reversal",
      "Flutter",
      "Adverse yaw",
      "Dutch roll Answer grid Question 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 Answer"
    ],
    "answer": "A",
    "explanation": "Aileron reversal. Aileron reversal. Common cures are an inboard (high-speed) aileron, spoilers for roll control, or rolling tails on fighters.",
    "source": "sizingQuiz",
    "page": 3,
    "solution": "sizingQuizSolutions",
    "solutionPage": 3,
    "note": "",
    "reference": null
  },
  {
    "id": "test-review-1",
    "number": 1,
    "prompt": "Which statement about points A and D on the drag polar is correct? Use Figure 3 on the reference sheet.",
    "options": [
      "At A the drag is mostly parasite (fast flight); at D it is mostly induced (slow flight)",
      "Both A and D are dominated by parasite drag, because both are at moderate speeds",
      "At A the drag is mostly induced (fast flight); at D it is mostly parasite (slow flight, large wing)",
      "Both A and D are dominated by induced drag, because both are at positive lift"
    ],
    "answer": "A",
    "explanation": "At A the drag is mostly parasite (fast flight); at D it is mostly induced (slow flight) At A the lift coefficient is low (high speed): induced drag is only about a third of the parasite drag. At D the lift coefficient is high (low speed): induced drag is more than five times the parasite drag. Induced drag grows as C2L (and falls with speed), while parasite drag is independent of CL. Lecture: Week 10",
    "source": "reviewQuiz",
    "page": 1,
    "solution": "reviewSolutions",
    "solutionPage": 1,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-2",
    "number": 2,
    "prompt": "Figure 1 shows the lift curve of an aerofoil. The curve does not pass through the origin: cl ≈ 0.48 at α = 0◦. What does this tell you? Use Figure 1 on the reference sheet.",
    "options": [
      "The aerofoil is cambered: it lifts at zero angle of attack, and its zero-lift angle is negative",
      "The aerofoil is already stalled at α = 0◦, so the curve starts high",
      "The wind-tunnel model was set at the wrong angle, so the curve should be shifted to the right",
      "The aerofoil is symmetric, because a symmetric section gives positive lift at zero angle of attack"
    ],
    "answer": "A",
    "explanation": "The aerofoil is cambered: it lifts at zero angle of attack, and its zero-lift angle is negative. A symmetric aerofoil gives cl = 0 at α = 0◦. Lift at zero angle of attack is the signature of camber: the curve is shifted to the left, so the zero-lift angle αL=0 is negative (about −4.4◦ here). Stall is where the curve flattens, near 16◦. Lecture: Week 5",
    "source": "reviewQuiz",
    "page": 1,
    "solution": "reviewSolutions",
    "solutionPage": 1,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-3",
    "number": 3,
    "prompt": "The reference area S used in CL = L/(qS) for a wing with a fuselage in the middle is…",
    "options": [
      "The area of the wing plus the area of the horizontal and vertical tails",
      "The trapezoidal wing area, extended through the fuselage to the centreline",
      "The wetted area of the wing, upper and lower surfaces together",
      "The exposed area of the wing only, measured outside the fuselage"
    ],
    "answer": "B",
    "explanation": "The trapezoidal wing area, extended through the fuselage to the centreline. The reference wing is a trapezoidal wing with its root chord on the fuselage centreline and the same area as the planform. It includes the part inside the fuselage, so it is a “fictitious” area, and the root aerofoil is at the centreline, not at the wing–body junction. The wetted area is used for skin friction, not for CL. Lecture: Week 6",
    "source": "reviewQuiz",
    "page": 1,
    "solution": "reviewSolutions",
    "solutionPage": 1,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-4",
    "number": 4,
    "prompt": "At fixed chord and span, a designer makes the wing aerofoil thicker (a larger t/c). The usual result is…",
    "options": [
      "More drag and a higher critical Mach number, but a heavier structure and less fuel volume",
      "More drag and a lower critical Mach number, but a lighter wing and more fuel volume",
      "Less drag and a lighter structure, while the critical Mach number is unchanged",
      "Less drag and a higher critical Mach number, with the wing weight unchanged"
    ],
    "answer": "B",
    "explanation": "More drag and a lower critical Mach number, but a lighter wing and more fuel volume. A thicker section has more separation (more drag) and a lower Mcrit, because the flow over a fatter upper surface speeds up more. But the deeper spar is more efficient, so the structure is lighter (wing weight ∝ 1/√t/c), and there is more volume for fuel. This is a trade study, not a free choice. Lecture: Week 5",
    "source": "reviewQuiz",
    "page": 1,
    "solution": "reviewSolutions",
    "solutionPage": 1,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-5",
    "number": 5,
    "prompt": "Why is a T-tail often chosen for a regional jet with its engines mounted on the rear fuselage?",
    "options": [
      "It removes the need for a horizontal tail, since the fin then provides the pitch control",
      "It is lighter than a conventional tail, because the fin needs no extra stiffening to carry the tailplane",
      "It lifts the tail clear of the exhaust and the wing wake, at the cost of a heavier fin and deep-stall risk",
      "It removes any risk of deep stall, since the tail stays above the wing wake at all angles of attack"
    ],
    "answer": "C",
    "explanation": "It lifts the tail clear of the exhaust and the wing wake, at the cost of a heavier fin and deep-stall risk. The T-tail keeps the tailplane in clean air, clear of the wing wake and of the exhaust from aft-fuselage engines. The end-plate effect of the tailplane on the fin allows a smaller fin. The cost is a heavier fin (it carries the tailplane) and the risk of deep stall, where the wing wake blankets the tail at high angle of attack. Lecture: Week 6",
    "source": "reviewQuiz",
    "page": 1,
    "solution": "reviewSolutions",
    "solutionPage": 1,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-6",
    "number": 6,
    "prompt": "In the refined empty-weight relation, the exponent on wing loading is −0.05 and on aspect ratio is +0.30. What is the physical reason for these signs, other things equal?",
    "options": [
      "A higher W0/S lowers the cruise L/D, which lightens the structure; a higher A raises it, which adds weight",
      "Both exponents are only fitted constants, so their signs have no physical meaning",
      "A higher W0/S means a larger wing with more skin; a higher A means a shorter span and a lighter wing",
      "A higher W0/S means a smaller, lighter wing; a higher A means a longer span and a heavier wing"
    ],
    "answer": "D",
    "explanation": "A higher W0/S means a smaller, lighter wing; a higher A means a longer span and a heavier wing. Wing loading is weight per unit area, so for a given weight a higher W0/S means a smaller wing, with less skin and structure. Wing weight rises roughly with √A, because a longer span raises the bending moment at the root. The exponents come from fitting data, but their signs follow the physics. This is why the refined equation reacts to the design point and the simple A W C0 equation cannot. Lecture: Weeks 6 and 9",
    "source": "reviewQuiz",
    "page": 1,
    "solution": "reviewSolutions",
    "solutionPage": 2,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-7",
    "number": 7,
    "prompt": "The cruise curve first falls and then rises as W /S increases. Why does it rise on the right-hand side? Use Figure 4 on the reference sheet.",
    "options": [
      "At high W /S the engines lose thrust faster, so more thrust must be installed",
      "At high W /S the aircraft is lighter, so the lift coefficient needed is larger",
      "At high W /S the induced drag, which grows with W /S, takes over from parasite drag",
      "At high W /S the wing is larger, so the parasite drag takes over from the induced drag"
    ],
    "answer": "C",
    "explanation": "At high W /S the induced drag, which grows with W /S, takes over from parasite drag. In cruise, T /W = qCD0W /S + W /SqπAe . The first (parasite) term falls with W /S and dominates on the left; the second (induced) term grows with W /S and dominates on the right. A higher W /S means a smal ler wing, not a larger one. Lecture: Week 8",
    "source": "reviewQuiz",
    "page": 2,
    "solution": "reviewSolutions",
    "solutionPage": 2,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-8",
    "number": 8,
    "prompt": "Why does a slotted flap give a larger increase in cl,max than a plain flap of the same chord and deflection?",
    "options": [
      "The slot makes the leading edge rounder, so the nose stall is delayed",
      "The slot removes camber from the flap, so the drag falls while the lift rises",
      "The slot lets the flap slide aft, which increases the wing area as well",
      "The slot feeds high-energy air onto the upper surface, so the flow stays attached"
    ],
    "answer": "D",
    "explanation": "The slot feeds high-energy air onto the upper surface, so the flow stays attached. Air from the high-pressure lower surface passes through the slot and blows high-energy air along the flap’s upper surface (boundary-layer control). This delays separation, so more deflection is usable, giving a much larger ∆cl,max and less drag than a plain flap. Increasing area is the job of a Fowler flap, and nose stall is the job of a slat. Lecture: Week 5",
    "source": "reviewQuiz",
    "page": 2,
    "solution": "reviewSolutions",
    "solutionPage": 2,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-9",
    "number": 9,
    "prompt": "Which statement about the vertical position of the wing is correct?",
    "options": [
      "A low wing needs the least dihedral, because its roll stability is already high",
      "A mid wing is the lightest arrangement, because the spar passes straight through the cabin",
      "A high wing keeps the fuselage low for cargo loading, but the gear often needs fuselage pods",
      "A low wing gives the best ground clearance for engines and propellers on the ground"
    ],
    "answer": "C",
    "explanation": "A high wing keeps the fuselage low for cargo loading, but the gear often needs fuselage pods. A high wing allows a low fuselage and good engine clearance, but the gear often has to be stowed in fuselage pods (weight and drag), and the pilot’s view is blocked in a turn. A low wing has poor ground clearance. In a mid wing the spar cannot pass through the cabin, which adds weight. A low wing needs the most dihedral (5 to 7 degrees for unswept civil wings). Lecture: Week 6",
    "source": "reviewQuiz",
    "page": 2,
    "solution": "reviewSolutions",
    "solutionPage": 2,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-10",
    "number": 10,
    "prompt": "The simplified sizing method assumes that the only weight lost during the mission is fuel. Which mission would therefore need a different method?",
    "options": [
      "A regional turboprop that climbs and descends repeatedly",
      "A bomber that drops its weapons part-way through the mission",
      "A long-range airliner that cruises for 6,000 nautical miles",
      "A business jet that loiters for 30 minutes before landing"
    ],
    "answer": "B",
    "explanation": "A bomber that drops its weapons part-way through the mission. The sizing equation and the Breguet fractions assume that the aircraft gets lighter only by burning fuel, with crew and payload carried to the end. The method is therefore not suitable for combat or payload-drop missions, where a large weight leaves the aircraft part-way through. Long range, a loiter and repeated climbs are all handled by the segment fractions. Lecture: Week 4",
    "source": "reviewQuiz",
    "page": 2,
    "solution": "reviewSolutions",
    "solutionPage": 2,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-11",
    "number": 11,
    "prompt": "Each drag component scales naturally with a different area. Which pairing is correct?",
    "options": [
      "Skin friction: wetted area; separation drag: maximum cross-section; induced drag: reference area",
      "Skin friction: maximum cross-section; separation drag: reference area; induced drag: wetted area",
      "Skin friction: wetted area; separation drag: wetted area; induced drag: maximum cross-section",
      "Skin friction: reference area; separation drag: wetted area; induced drag: maximum cross-section"
    ],
    "answer": "A",
    "explanation": "Skin friction: wetted area; separation drag: maximum cross-section; induced drag: reference area. Skin friction acts over the whole surface, so it scales with the wetted area Swet. Separation (form) drag is a pressure drag behind a bluff shape, so it scales with the maximum cross-section. Induced drag is a function of lift, so it is referred to the wing reference area Sref . This is the last row of the drag map. Lecture: Week 10",
    "source": "reviewQuiz",
    "page": 2,
    "solution": "reviewSolutions",
    "solutionPage": 2,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-12",
    "number": 12,
    "prompt": "As the angle of attack is increased towards the stall, what happens to the suction peak at point 2? Use Figure 2 on the reference sheet.",
    "options": [
      "It becomes less negative and moves aft, so the adverse gradient behind it is gentler",
      "It becomes more negative and moves nearer the leading edge, so the adverse gradient is steeper",
      "It moves to the trailing edge, so the flow starts to separate there",
      "It stays where it is, since only the lower-surface pressure changes with angle of attack"
    ],
    "answer": "B",
    "explanation": "It becomes more negative and moves nearer the leading edge, so the adverse gradient is steeper. More angle of attack makes the flow accelerate harder round the nose: the peak suction (Cp minimum) becomes more negative and sits closer to the leading edge. The recovery behind it must then be steeper, so the adverse gradient grows, and separation begins sooner. This is the pressure-distribution picture of stall. Lecture: Week 5",
    "source": "reviewQuiz",
    "page": 2,
    "solution": "reviewSolutions",
    "solutionPage": 3,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-13",
    "number": 13,
    "prompt": "Suppose (L/D)max of a jet transport rises, while the statistical empty-weight relation We/W0 = A W C0 Kvs and the mission stay the same. After the sizing is repeated, the take-off weight W0…",
    "options": [
      "Falls by more than the fuel saved, because less fuel also needs less structure",
      "Stays the same, because the payload and the crew fix the size of the aircraft",
      "Falls by exactly the fuel saved, because the crew and payload weights do not change",
      "Rises, because a wing with a higher L/D always needs a heavier structure"
    ],
    "answer": "A",
    "explanation": "Falls by more than the fuel saved, because less fuel also needs less structure. A higher L/D raises the cruise and loiter fractions, so Wf/W0 falls. The empty weight follows We = (We/W0) W0, so it falls too. Since W0 = Wcrew + Wpayload + Wf + We, the drop in W0 is the fuel saved plus the empty weight saved. This is the growth (snowball) effect in the sizing equation, and it works in both directions. Lecture: Weeks 4 and 9",
    "source": "reviewQuiz",
    "page": 2,
    "solution": "reviewSolutions",
    "solutionPage": 3,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-14",
    "number": 14,
    "prompt": "Which point on the drag polar gives the highest lift-to-drag ratio? Use Figure 3 on the reference sheet.",
    "options": [
      "Point A",
      "Point B",
      "Point C",
      "Point D"
    ],
    "answer": "B",
    "explanation": "Point B. L/D = CL/CD is the slope of the line from the origin to the point, and the best point is where that line is tangent to the polar. Reading the figure: A ≈ 0.35/0.026 = 13.4, B ≈ 0.63/0.040 = 15.8, C ≈ 1.10/0.081 = 13.7, D ≈ 1.50/0.133 = 11.3. B is the best. At B the induced drag equals the parasite drag. Lecture: Week 10",
    "source": "reviewQuiz",
    "page": 2,
    "solution": "reviewSolutions",
    "solutionPage": 3,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-15",
    "number": 15,
    "prompt": "For the aerofoil of Figure 1, the straight part of the lift curve has a slope of about 0.11 per degree and cl ≈ 0.48 at α = 0◦. The zero-lift angle of attack is about… Use Figure 1 on the reference sheet.",
    "options": [
      "−48◦",
      "−4.4◦",
      "−0.5◦",
      "+4.4◦"
    ],
    "answer": "B",
    "explanation": "−4.4◦. On the straight part, cl = a (α − αL=0). At α = 0: 0.48 = 0.11 (0 − αL=0), so αL=0 = −0.48/0.11 = −4.4◦. Check on the figure: the curve crosses cl = 0 at about −4.4◦. A positive value would put the zero-lift point on the wrong side; −48◦ comes from a decimal slip. Lecture: Week 5",
    "source": "reviewQuiz",
    "page": 3,
    "solution": "reviewSolutions",
    "solutionPage": 3,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-16",
    "number": 16,
    "prompt": "A wing section is tested at Re = 1 × 106, and the real wing will fly at Re = 1 × 107. Which statement is the most reasonable?",
    "options": [
      "The lift-curve slope is ten times larger at the higher Re, in proportion to Re",
      "All the coefficients are identical, because they are dimensionless numbers",
      "The slope of the lift curve is much the same; cl,max is usually higher and friction drag lower",
      "The maximum lift coefficient is lower, because the boundary layer is thicker"
    ],
    "answer": "C",
    "explanation": "The slope of the lift curve is much the same; cl,max is usually higher and friction drag lower. cl, cd and cm are functions of α, Re and M , so being dimensionless does not make them independent of Re. The slope of the straight part is set mainly by the (inviscid) flow, about 2π per radian. A higher Re gives a relatively thinner boundary layer, lower skin-friction coefficient and later separation, so cl,max is usually higher. Lecture: Weeks 5 and 10",
    "source": "reviewQuiz",
    "page": 3,
    "solution": "reviewSolutions",
    "solutionPage": 3,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-17",
    "number": 17,
    "prompt": "The flap system is improved so that CL,max rises. On the constraint diagram, the landing limit and the take-off line… Use Figure 4 on the reference sheet.",
    "options": [
      "Landing limit moves right (higher W /S allowed); take-off line moves down (less T /W needed)",
      "Landing limit moves right, but the take-off line stays where it is, since flaps only affect landing",
      "Both lines stay where they are, because CL,max only changes the cruise curve",
      "Landing limit moves left (lower W /S allowed); take-off line moves up (more T /W needed)"
    ],
    "answer": "A",
    "explanation": "Landing limit moves right (higher W /S allowed); take-off line moves down (less T /W needed) The landing limit comes from W /S = 12ρV 2CL,max-type relations, so a larger CL,max allows a larger W /S: the vertical line moves right. In the take-off relation W /S = TOP σ CLTO (T /W ), a larger CLTO means less T /W for the same W /S, so the line rotates downwards. Better high-lift devices are the first thing to try when one requirement forces an unreasonable W /S. Lecture: Week 8",
    "source": "reviewQuiz",
    "page": 3,
    "solution": "reviewSolutions",
    "solutionPage": 3,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-18",
    "number": 18,
    "prompt": "In the sizing method, the design take-off gross weight W0 is…",
    "options": [
      "Always the maximum take-off weight that the regulations allow for the aircraft",
      "The weight at the end of the mission, after all the fuel and reserve have been used",
      "The weight at the start of the design mission (not always the maximum take-off weight)",
      "The weight of the aircraft with empty fuel tanks, including crew and payload"
    ],
    "answer": "C",
    "explanation": "The weight at the start of the design mission (not always the maximum take-off weight) W0 = Wcrew + Wpayload + Wf + We is the weight at the start of the design mission, which is not necessarily the maximum take-off weight. Every weight fraction in the method (Wf/W0, We/W0) is measured against it. Lecture: Week 4",
    "source": "reviewQuiz",
    "page": 3,
    "solution": "reviewSolutions",
    "solutionPage": 3,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-19",
    "number": 19,
    "prompt": "Thin-aerofoil theory (steady, incompressible, inviscid flow) predicts the section lift-curve slope to be…",
    "options": [
      "π per radian (about 0.055 per degree)",
      "Larger for a more cambered section, because camber adds lift at every angle",
      "About 0.011 per degree for every aerofoil",
      "2π per radian (about 0.11 per degree), whatever the camber"
    ],
    "answer": "D",
    "explanation": "2π per radian (about 0.11 per degree), whatever the camber. Thin-aerofoil theory gives cl = 2π(α − αL=0) with α in radians: 2π × π/180 = 0.110 per degree. Camber only shifts the curve (it makes αL=0 negative); it does not change the slope. Real aerofoils come out a little below 2π because of viscosity (the slope in Figure 1 is about 0.11 per degree). Lecture: Week 5",
    "source": "reviewQuiz",
    "page": 3,
    "solution": "reviewSolutions",
    "solutionPage": 4,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-20",
    "number": 20,
    "prompt": "A cruise thrust requirement T /W = 1/(L/D) is converted to take-off conditions. The conversion includes the factor TTO/Tcruise (the inverse of the thrust lapse) because…",
    "options": [
      "The lift-to-drag ratio is higher at take-off than in cruise, so the thrust has to be scaled up",
      "The drag at take-off is lower than in cruise, so the cruise value must be scaled up to match",
      "The aircraft is lighter in cruise than at take-off, so less thrust is needed per unit of weight",
      "The engines give much less thrust at cruise altitude and speed than at sea-level static"
    ],
    "answer": "D",
    "explanation": "The engines give much less thrust at cruise altitude and speed than at sea-level static. The design T /W is defined at sea level, zero velocity, maximum throttle and take-off weight. A high-bypass turbofan keeps only about 20 to 25% of its take-off thrust at cruise, so a cruise requirement must be multiplied by TTO/Tcr (about 4 to 5) to find the take-off rating. The lighter weight in cruise is accounted for by a different factor, Wcr/WTO ≈ 0.956. Lecture: Week 8",
    "source": "reviewQuiz",
    "page": 3,
    "solution": "reviewSolutions",
    "solutionPage": 4,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-21",
    "number": 21,
    "prompt": "Between point 2 and point 4 on the upper surface, the pressure coefficient rises along the flow. This is… Use Figure 2 on the reference sheet.",
    "options": [
      "An adverse pressure gradient, in which the boundary layer may separate",
      "A favourable pressure gradient, which keeps the boundary layer attached",
      "A favourable pressure gradient, in which the flow keeps accelerating",
      "An adverse pressure gradient, in which a shock wave must form"
    ],
    "answer": "A",
    "explanation": "An adverse pressure gradient, in which the boundary layer may separate. Behind the suction peak the pressure rises (dp/dx > 0): an adverse gradient. It slows the air near the wall and can cause the boundary layer to separate. Ahead of the peak (point 1 to point 2) the pressure falls, which is the favourable gradient. No shock wave is needed for an adverse gradient to exist. Lecture: Week 5",
    "source": "reviewQuiz",
    "page": 3,
    "solution": "reviewSolutions",
    "solutionPage": 4,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-22",
    "number": 22,
    "prompt": "The horizontal tailplane is normally swept about 5◦ more than the wing. The reason is that it then…",
    "options": [
      "Produces more lift than the wing at the same angle of attack",
      "Is lighter than an unswept tail of the same area, so the aircraft weighs less",
      "Stalls after the wing and has a higher critical Mach number",
      "Has less wetted area, so the skin-friction drag of the tail is lower"
    ],
    "answer": "C",
    "explanation": "Stalls after the wing and has a higher critical Mach number. If the tail stalled before the wing, the pilot would lose pitch control just when it is needed, and a tail with a lower Mcr would lose its elevator effectiveness first at transonic speed. Extra sweep (and a similar or slightly thinner section) delays both. Sweep does not make a tail lighter or smaller. Lecture: Week 6",
    "source": "reviewQuiz",
    "page": 3,
    "solution": "reviewSolutions",
    "solutionPage": 4,
    "note": "The supplied answer is C. Extra sweep is a preliminary design trend, not a guarantee of tail stall order: local downwash, incidence, section and high-angle wake shielding must also be checked.",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-23",
    "number": 23,
    "prompt": "A flying-school trainer must give the pilot a gentle, forgiving stall. Which aerofoil choice helps most?",
    "options": [
      "A flat plate, because it stalls earliest and so gives the most warning to the pilot",
      "A very thin section (below 6%), because it stalls abruptly and the stall is easy to recognise",
      "A section of 6 to 14% thickness with a sharper nose, so that the lift drops quickly and warns the pilot",
      "A thick section (t/c above about 14%) with a rounded nose, so that separation starts at the trailing edge"
    ],
    "answer": "D",
    "explanation": "A thick section (t/c above about 14%) with a rounded nose, so that separation starts at the trailing edge. Thick, round-nosed sections (above about 14%) stall gradually: separation starts at the trailing edge, moves forward, and the lift falls slowly with a small change in pitching moment. Sections of 6 to 14% stall abruptly (leading-edge separation), very thin sections lose lift smoothly but with large pitching-moment changes, and a flat plate stalls earliest and worst. Lecture: Week 5",
    "source": "reviewQuiz",
    "page": 4,
    "solution": "reviewSolutions",
    "solutionPage": 4,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-24",
    "number": 24,
    "prompt": "In the simplified sizing method, the descent at the end of the cruise is…",
    "options": [
      "Given its own historical weight fraction of 0.985, the same as the climb",
      "Included in the cruise range, so it has no weight fraction of its own",
      "Ignored, because an aircraft with its engines at idle burns no fuel",
      "Merged with the loiter, which is then made longer to match"
    ],
    "answer": "B",
    "explanation": "Included in the cruise range, so it has no weight fraction of its own. The method treats descent as part of the cruise range. Only three segments use fixed historical fractions: warm-up and take-off (0.970), climb (0.985) and landing (0.995). Cruise and loiter come from the Breguet equations. A descent does burn a little fuel, but that fuel is already inside the range. Lecture: Week 4",
    "source": "reviewQuiz",
    "page": 4,
    "solution": "reviewSolutions",
    "solutionPage": 4,
    "note": "This question refers to the simplified Week 4 method. The refined Week 9 method includes a separate descent fraction; do not include descent twice.",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-25",
    "number": 25,
    "prompt": "In the aerofoil NACA 632-415, what do the last three digits, 415, tell us?",
    "options": [
      "A design cl of 0.6 and a thickness of 15% of the chord",
      "A maximum camber of 4% at 15% of the chord, as in a 4-digit section",
      "A low-drag range of ±0.4 about a design cl of 0.15",
      "A design cl of 0.4 and a thickness of 15% of the chord"
    ],
    "answer": "D",
    "explanation": "A design cl of 0.4 and a thickness of 15% of the chord. 6-series naming: 6 is the series, 3 is the position of minimum pressure (30% chord), the subscript 2 is the low-drag range (±0.2 about the design cl), 4 is the design cl in tenths (0.4) and 15 is the thickness in per cent of the chord. The 4-digit rule (camber and position) and the 5-digit rule (first digit ×0.15) do not apply to the 6-series. Lecture: Week 5",
    "source": "reviewQuiz",
    "page": 4,
    "solution": "reviewSolutions",
    "solutionPage": 4,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-26",
    "number": 26,
    "prompt": "For the wing in the figure, a propeller aircraft flying for maximum endurance (loiter) operates where the induced drag is three times the parasite drag. Which point is closest? Use Figure 3 on the reference sheet.",
    "options": [
      "Point A",
      "Point B",
      "Point C",
      "Point D"
    ],
    "answer": "C",
    "explanation": "C: Point C. Here CD0 = 0.020 and CDi ≈ 0.081 − 0.020 = 0.061 ≈ 3CD0, the propeller endurance condition under the simple fixed-efficiency polar. Point B has equal parasite and induced drag; at A, induced drag is about one third of parasite drag; at D it is about 5.6 times parasite drag.",
    "source": "reviewQuiz",
    "page": 4,
    "solution": "reviewSolutions",
    "solutionPage": 5,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-27",
    "number": 27,
    "prompt": "The NACA 0012 aerofoil is a common choice for tail surfaces because…",
    "options": [
      "It is symmetric, so it gives no lift at zero angle of attack and lifts up or down equally",
      "It has the highest maximum lift coefficient of the NACA family, which suits a small tail",
      "It is the thinnest NACA section, so it has the lowest drag at every speed",
      "Its design keeps laminar flow over most of the chord, which saves tail drag"
    ],
    "answer": "A",
    "explanation": "It is symmetric, so it gives no lift at zero angle of attack and lifts up or down equally. In NACA 0012 the digits “00” mean no camber and “12” means 12% thickness. A symmetric section has αL=0 = 0 and behaves the same for positive and negative angles, which suits a tail that has to push up or down for trim and control. It is not specially thin and does not have a laminar-flow design. Lecture: Week 5",
    "source": "reviewQuiz",
    "page": 4,
    "solution": "reviewSolutions",
    "solutionPage": 5,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-28",
    "number": 28,
    "prompt": "Many swept high-wing aircraft have anhedral (negative dihedral). The reason is that…",
    "options": [
      "It lets the flaps be deflected further at take-off and landing without stalling",
      "It gives the engines and propellers more ground clearance on rough fields",
      "Sweep and a high wing both add roll stability; too much causes Dutch roll",
      "It reduces the wetted area of the wing and therefore the skin-friction drag"
    ],
    "answer": "C",
    "explanation": "Sweep and a high wing both add roll stability; too much causes Dutch roll. Dihedral gives roll stability, but sweep and a high wing position each add their own. Too much total roll stability leads to Dutch roll (a coupled yaw–roll oscillation), so such aircraft use little or negative dihedral (for example −5◦ to −2◦ for a subsonic swept high wing). Dihedral and fin size are chosen together. Lecture: Week 6",
    "source": "reviewQuiz",
    "page": 4,
    "solution": "reviewSolutions",
    "solutionPage": 5,
    "note": "The supplied answer is C. More precisely, Dutch-roll behaviour depends on coupled lateral-directional stability and damping; dihedral effect alone does not determine whether the motion grows or decays.",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-29",
    "number": 29,
    "prompt": "The aircraft will now operate from a hot, high-altitude airport, where the density ratio σ is lower. What happens to the take-off line on the constraint diagram? Use Figure 4 on the reference sheet.",
    "options": [
      "It moves to the right without changing its slope",
      "It rotates downwards, because thin air needs less thrust",
      "It does not change, because take-off is set by the wing and not by the air density",
      "It rotates upwards: more T /W is needed at every W /S for the same distance"
    ],
    "answer": "D",
    "explanation": "It rotates upwards: more T /W is needed at every W /S for the same distance. From TOP = W /Sσ CLTO (T /W ) , at a fixed distance, T /W = W /STOP σ CLTO . A smaller σ gives a larger T /W at every W /S, so the line is steeper. Hot, high fields need a bigger wing (lower W /S) or more thrust or more lift from the flaps. Lecture: Week 8",
    "source": "reviewQuiz",
    "page": 4,
    "solution": "reviewSolutions",
    "solutionPage": 5,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-30",
    "number": 30,
    "prompt": "How is the drag-divergence Mach number MDD related to the critical Mach number Mcr of the same wing?",
    "options": [
      "MDD is higher: sonic flow appears first at Mcr , but the drag rises sharply only later",
      "They are the same Mach number, because both mark the start of the shock",
      "MDD is lower, because the drag starts to rise before any local flow is sonic",
      "MDD is the Mach number at which the whole aeroplane first flies supersonically"
    ],
    "answer": "A",
    "explanation": "MDD is higher: sonic flow appears first at Mcr , but the drag rises sharply only later. Mcr is the free-stream Mach number at which sonic flow first appears somewhere on the surface. A weak shock costs very little drag at first, so CD takes longer to rise: MDD is defined where CD has risen by 0.002 (20 counts) above its subsonic value. So MDD > Mcr . Sweep raises both. Lecture: Week 6",
    "source": "reviewQuiz",
    "page": 4,
    "solution": "reviewSolutions",
    "solutionPage": 5,
    "note": "The 20-count criterion is the convention quoted by this solution sheet. Other drag-divergence criteria exist; use the definition specified in the question.",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-31",
    "number": 31,
    "prompt": "Why do aerofoils for supersonic flight have sharp (almost knife-edge) leading edges?",
    "options": [
      "A sharp nose is needed to produce any lift at zero angle of attack",
      "A blunt nose forms a strong detached bow shock, with large wave drag",
      "A sharp nose gives the highest maximum lift coefficient at low speed",
      "A sharp nose keeps the boundary layer laminar over the whole chord"
    ],
    "answer": "B",
    "explanation": "A blunt nose forms a strong detached bow shock, with large wave drag. A sharp or nearly sharp leading edge avoids a strong bow shock. The opposite is true at low speed: a large leading-edge radius gives a high cl,max, so thick, round-nosed sections suit low speed and thin, sharp-nosed sections suit high and supersonic speed. Lecture: Week 5",
    "source": "reviewQuiz",
    "page": 5,
    "solution": "reviewSolutions",
    "solutionPage": 5,
    "note": "",
    "reference": "reviewReference"
  },
  {
    "id": "test-review-32",
    "number": 32,
    "prompt": "Wings of supersonic aircraft are swept back by 45◦ to 70◦ mainly to…",
    "options": [
      "Reduce the structural weight of the wing, because the root bending moment falls",
      "Raise the lift-curve slope, so that the wing gives more lift at low speed",
      "Make the aircraft fit into smaller hangars and onto carrier decks",
      "Keep the wing inside the Mach cone, so that the normal flow stays subsonic Answer grid Question 1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 Answer Question 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32 Answer"
    ],
    "answer": "D",
    "explanation": "Keep the wing inside the Mach cone, so that the normal flow stays subsonic. High sweep keeps the wing inside the Mach cone, so the wing meets only the (subsonic) normal component of the speed and the wave drag stays low. Sweep actually reduces the lift-curve slope and raises the structural weight (Wwing ∝ 1/ cos Λ), so those are costs, not reasons. Lecture: Week 6",
    "source": "reviewQuiz",
    "page": 5,
    "solution": "reviewSolutions",
    "solutionPage": 5,
    "note": "The supplied answer is D. Subsonic normal flow requires M∞ cos Λ < 1; a sweep angle in the quoted range does not guarantee this at every supersonic Mach number.",
    "reference": "reviewReference"
  }
];
