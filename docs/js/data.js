window.STUDY_DATA = {
  formulaSheet: [
    {
      group: "Physical Constants",
      items: [
        { label: "Permeability of free space", tex: "\\mu_0 = 4\\pi \\cdot 10^{-7}\\text{ [H/m]}" },
        { label: "Permittivity of free space", tex: "\\varepsilon_0 = 8.854 \\cdot 10^{-12}\\text{ [F/m]}" },
        { label: "Speed of light in vacuum", tex: "c_0 = \\frac{1}{\\sqrt{\\mu_0 \\varepsilon_0}} \\approx 3 \\cdot 10^8\\text{ [m/s]}" },
        { label: "Stefan-Boltzmann constant", tex: "\\sigma = 5.67 \\cdot 10^{-8}\\text{ [W/(m}^2\\text{K}^4)] = 5.67 \\cdot 10^{-12}\\text{ [W/(cm}^2\\text{K}^4)]" }
      ]
    },
    {
      group: "Thermal Rating & Ampacity (Problem 2)",
      items: [
        { label: "Temperature-dependent resistance", tex: "R(T) = R(T_{\\text{ref}})\\left(1 + \\alpha(T - T_{\\text{ref}})\\right)\\text{ [}\\Omega\\text{]}" },
        { label: "Cylindrical insulation thermal resistance", tex: "T_i = \\frac{\\rho_i}{2\\pi} \\ln\\left(\\frac{r_{i+1}}{r_i}\\right)\\text{ [Km/W]}" },
        { label: "Single buried cable soil thermal resistance", tex: "T_{\\text{soil}} = \\frac{\\rho_{\\text{soil}}}{2\\pi} \\ln\\left(\\frac{4H}{D}\\right)\\text{ [Km/W]}" },
        { label: "3-phase flat formation mutual heating (given in exams)", tex: "T'_{\\text{soil}} \\approx \\frac{\\rho_{\\text{soil}}}{2\\pi}\\left[\\ln\\left(\\frac{4H}{D}\\right) + \\ln\\left(1 + \\left(\\frac{2H}{d_{c-c}}\\right)^2\\right)\\right]\\text{ [Km/W]}" },
        { label: "OHL convective cooling (WATCH UNITS: cm and cm/s)", tex: "P_{\\text{conv}} = 15.95 \\cdot 10^{-4} (v d)^{0.462}(T - T_a)\\text{ [W/cm]}" },
        { label: "OHL radiative cooling (T in Kelvin!)", tex: "P_{\\text{rad}} = \\varepsilon \\sigma (T^4 - T_a^4) \\cdot \\pi d\\text{ [W/cm]}" },
        { label: "OHL solar heating (projected width d)", tex: "P_{\\text{solar}} = \\alpha' p_{\\text{solar}} d\\text{ [W/cm]}" },
        { label: "Adiabatic short-circuit heating (exact with R(T))", tex: "I_{sc}^2 r(T_{\\text{ref}}) t = \\frac{m c_p}{\\alpha} \\ln\\left(\\frac{1 + \\alpha(T_{\\max} - T_{\\text{ref}})}{1 + \\alpha(T_i - T_{\\text{ref}})}\\right)" }
      ]
    },
    {
      group: "Series Impedance & Fault Currents (Problem 3)",
      items: [
        { label: "Carson equivalent earth return depth", tex: "D_{eq} = 2H + 658\\sqrt{\\frac{\\rho_{\\text{soil}}}{f}}\\text{ [m]}" },
        { label: "Bundle conductor equivalent radius (m subconductors, radius r, circle radius R0)", tex: "r_{eq} = \\sqrt[m]{m \\cdot r \\cdot R_0^{m-1}}\\text{ [m]}" },
        { label: "Self impedance (length d)", tex: "Z_{ii} = \\left(r_{\\text{cond},ii} + \\frac{\\omega\\mu_0}{8}\\right)d + j\\omega\\frac{\\mu_0}{2\\pi}\\left(\\frac{1}{4} + \\ln\\frac{D_{eq}}{r_{eq}}\\right)d\\text{ [}\\Omega\\text{]}" },
        { label: "Mutual impedance (distance dij)", tex: "Z_{ij} = \\frac{\\omega\\mu_0}{8}d + j\\omega\\frac{\\mu_0}{2\\pi}\\ln\\left(\\frac{D_{eq}}{d_{ij}}\\right)d\\text{ [}\\Omega\\text{]}" }
      ]
    },
    {
      group: "Capacitance, Inductance & Travelling Waves (Problems 4, 5, 6)",
      items: [
        { label: "Overhead wire capacitance & wave impedance", tex: "c = \\frac{2\\pi\\varepsilon_0}{\\ln(2H/r)}\\text{ [F/m]}, \\quad Z_0 \\approx 60\\ln\\left(\\frac{2H}{r}\\right)\\text{ [}\\Omega\\text{]}" },
        { label: "Coaxial cable capacitance and inductance", tex: "c = \\frac{2\\pi\\varepsilon_r\\varepsilon_0}{\\ln(r_{i+1}/r_i)}\\text{ [F/m]}, \\quad l = \\frac{\\mu_0}{2\\pi}\\ln\\left(\\frac{r_{i+1}}{r_i}\\right)\\text{ [H/m]}" },
        { label: "Parallel-plate capacitance", tex: "C = \\varepsilon_r\\varepsilon_0 \\frac{A}{d}\\text{ [F]}" },
        { label: "Transmission and reflection coefficients (from Z1 to Z2)", tex: "\\alpha_{12} = \\frac{2Z_2}{Z_1 + Z_2}, \\qquad \\beta_{12} = \\frac{Z_2 - Z_1}{Z_1 + Z_2}" }
      ]
    },
    {
      group: "Long-Line (ABCD) Equations (Problem 5)",
      items: [
        { label: "Propagation constant and characteristic impedance", tex: "\\gamma = \\sqrt{zy}, \\quad Z_c = \\sqrt{\\frac{z}{y}}, \\quad z = r + j\\omega l, \\quad y = g + j\\omega c" },
        { label: "Two-port ABCD matrix", tex: "\\begin{bmatrix} U_A \\\\ I_A \\end{bmatrix} = \\begin{bmatrix} \\cosh(\\gamma d) & Z_c \\sinh(\\gamma d) \\\\ \\frac{1}{Z_c}\\sinh(\\gamma d) & \\cosh(\\gamma d) \\end{bmatrix} \\begin{bmatrix} U_B \\\\ I_B \\end{bmatrix}" },
        { label: "Lossless identities", tex: "\\gamma = j\\beta, \\quad \\beta = \\omega\\sqrt{lc}, \\quad \\cosh(j\\beta d) = \\cos(\\beta d), \\quad \\sinh(j\\beta d) = j\\sin(\\beta d)" }
      ]
    }
  ],

  flashcards: [
    {
      cat: "Circuit Breakers",
      q: "What is a condenser bushing and why is it used on transformers and dead-tank breakers?",
      a: "It is an insulated feed-through that carries a high-voltage conductor into a grounded metal tank. Inside, concentric metallic foil cylinders (a condenser body) grade the electric field radially and axially so local breakdown does not occur at the flange or along the surface."
    },
    {
      cat: "Circuit Breakers",
      q: "Why does a dead-tank circuit breaker have a Current Transformer (CT) on BOTH sides of the interrupter?",
      a: "CTs measure current and feed protection relays. Placing one CT on each side creates overlapping protection zones so the system can distinguish whether a fault happened inside the breaker or outside on the line or busbar."
    },
    {
      cat: "Circuit Breakers",
      q: "Why do UHV live-tank breakers use 2 or 4 breaking chambers in series, and what goes in parallel with each chamber?",
      a: "Dielectric recovery across a single gap does not scale linearly with gap length, so very high voltages require multiple gaps in series (1 gap up to ~245-300 kV, 2 gaps for ~400-550 kV, 4 gaps for 800-1100 kV UHV). Grading capacitors are mounted in parallel with each chamber to force equal voltage sharing across the open gaps."
    },
    {
      cat: "Circuit Breakers",
      q: "Explain the difference between DRV (Dielectric Recovery Voltage) and TRV (Transient Recovery Voltage).",
      a: "After current interrupts at a zero crossing, DRV is how fast the contact gap regains its insulating strength as the hot arc plasma cools. TRV is the oscillating grid voltage building up across the opening contacts. If $\\text{TRV} > \\text{DRV}$ (the curves cross), the arc reignites (restrike), which can destroy the breaker."
    },
    {
      cat: "Circuit Breakers",
      q: "Dead-tank vs. Live-tank circuit breaker: what is the main advantage of each?",
      a: "Dead-tank breakers have a grounded enclosure and low center of gravity, making them better for seismic (earthquake) zones and allowing integrated bushing CTs. Live-tank breakers use less $\\text{SF}_6$ gas, are lighter and cheaper at very high voltages, and easily stack multiple interrupter chambers on porcelain insulators."
    },
    {
      cat: "Circuit Breakers",
      q: "Why is $\\text{SF}_6$ gas used in high-voltage circuit breakers, and what is its main drawback?",
      a: "$\\text{SF}_6$ is strongly electronegative, so it captures free electrons quickly and gives very high dielectric strength and fast thermal arc quenching at high pressure. Its major drawback is that it is an extreme greenhouse gas ($\\text{GWP} \\approx 23{,}500 \\times \\text{CO}_2$) and decomposes into toxic byproducts during arcing."
    },
    {
      cat: "Circuit Breakers",
      q: "What is a pre-insertion resistor (PIR) and what resistance value should it have?",
      a: "A PIR is temporarily connected in series with the line for about 10 ms (half an AC cycle) during line closing before the main contacts bypass it. Setting $R = Z_0$ (the line wave impedance) cuts the initial switching step in half, reducing worst-case open-end reclosing overvoltages from $3U_0$ down to about $1.5U_0$ to $2U_0$."
    },
    {
      cat: "Power Transformers",
      q: "What is the purpose of the conservator tank and Buchholz relay on an oil-filled transformer?",
      a: "The conservator tank sits above the main tank to absorb thermal expansion and contraction of the insulating oil while minimizing oil contact with air and moisture. The Buchholz relay sits in the pipe between the main tank and conservator; it detects gas bubbles from slow internal faults (alarm) and sudden oil surges from severe arcs (trip)."
    },
    {
      cat: "Power Transformers",
      q: "How do short-circuit forces deform a transformer winding?",
      a: "High fault currents interact with leakage magnetic flux (Lorentz force $\\mathbf{J} \\times \\mathbf{B}$). Radial forces expand the outer winding outward and crush/buckle the inner winding inward, while axial forces compress the winding vertically along the core leg."
    },
    {
      cat: "Power Transformers",
      q: "What is an On-Load Tap Changer (OLTC) inside a power transformer and how does it work?",
      a: "An OLTC adjusts the transformer's winding turns ratio while energized under load to regulate grid voltage (typically within $\\pm 10\\%$ to $\\pm 15\\%$). It uses a tap selector plus a fast diverter switch with transition resistors (or vacuum bottles) so it can move between taps without interrupting load current or dead-shorting adjacent turns."
    },
    {
      cat: "Power Transformers",
      q: "What is the purpose of the cooling radiator bank mounted on the side of a power transformer?",
      a: "It removes heat generated by copper ($I^2R$) and core losses from the insulating oil. Hot oil rises out of the top of the main tank into thin vertical radiator fins (increasing surface area), cools by natural or fan-forced air convection (ONAN/ONAF), and returns to the bottom of the tank."
    },
    {
      cat: "Power Transformers",
      q: "How is a power transformer's magnetic core designed behind its steel clamping frame, and why?",
      a: "The core guides magnetic flux between the primary and secondary windings. It is built from thin, insulated sheets of grain-oriented silicon steel (laminations) stacked together to drastically reduce eddy-current losses, while grain orientation lowers hysteresis losses."
    },
    {
      cat: "Line & Cable Hardware",
      q: "What is a Stockbridge damper and why is it mounted near insulator suspension clamps?",
      a: "It is a dumbbell-shaped vibration damper attached to overhead conductors. It dissipates wind-induced aeolian vibrations so the conductor strands do not suffer mechanical fatigue and break at the rigid clamp."
    },
    {
      cat: "Line & Cable Hardware",
      q: "What are the two main purposes of arcing horns on an overhead line insulator string?",
      a: "First, they guide a flashover arc away from the porcelain or glass insulator surface so heat does not crack or degrade the sheds. Second, they create a defined air gap that reduces statistical scatter (standard deviation) in the flashover voltage."
    },
    {
      cat: "Line & Cable Hardware",
      q: "What are the inner and outer semicons in an XLPE power cable?",
      a: "They are carbon-black-filled semiconducting polymer layers extruded directly on the conductor and over the XLPE insulation. They create smooth equipotential surfaces to prevent local electric field spikes from stranded wires or air voids, and they bond tightly to the XLPE insulation."
    },
    {
      cat: "Substation Equipment",
      q: "How does a Capacitive Voltage Transformer (CVT) work?",
      a: "A stack of series capacitors forms a capacitive voltage divider that steps transmission voltage (e.g., 420 kV) down to an intermediate level (e.g., 12 kV). A small inductive voltage transformer then steps that down to standard metering and relay levels (110 V or 220 V)."
    },
    {
      cat: "Earth Potential Rise (EPR)",
      q: "Define Touch Voltage ($U_{ST}$), Step Voltage ($U_{SS}$), and Transferred Potential ($U_{TSTE}$).",
      a: "Touch voltage ($U_{ST}$) is the potential difference between a person's hand touching grounded metallic equipment and their feet on the ground. Step voltage ($U_{SS}$) is the potential difference between two feet ~1 m apart on the earth surface. Transferred potential ($U_{TSTE}$) happens when a metallic conductor (like a cable shield or fence) carries the substation EPR out to remote zero-potential ground."
    },
    {
      cat: "Earth Potential Rise (EPR)",
      q: "How do buried potential grading conductors ($S_1$ to $S_3$) around a transformer tank reduce touch voltage?",
      a: "They are buried loops connected to the grounding grid at increasing depths and distances around the equipment. They lift the local soil surface potential closer to the tank potential, flattening the voltage gradient so the difference between hand and feet ($U_{ST}$) becomes much smaller."
    },
    {
      cat: "Earth Potential Rise (EPR)",
      q: "Why does the $X/R$ ratio of a line matter for fault currents and circuit breakers?",
      a: "A high $X/R$ ratio means a long DC time constant ($\\tau = L/R = X/(\\omega R)$). When a fault occurs near voltage zero, the fault current has a large slowly decaying DC offset, producing a higher asymmetric peak current (larger mechanical forces) and delayed current zeros that make breaker interruption harder."
    }
  ],

  modules: [
    {
      id: "m1",
      number: 1,
      shortTitle: "Components & Safety",
      title: "Substation Components, Circuit Breakers & Grounding",
      examSlot: "Problem 1 (5p)",
      appearsIn: "2020, 2022, 2023, 2024 Jan, 2024 Apr, 2025, 2026",
      summary: "Identify high-voltage hardware, explain design trade-offs, analyze DRV vs. TRV arc interruption, and handle Earth Potential Rise (EPR).",
      basics: {
        intro: "Problem 1 on every EI2435/36 exam is a 5-point conceptual and design question. You do not need heavy math here, which makes it the easiest 5 points on the exam if we know the core components and why they are built the way they are. Prof. Edin always grades two things: (1) name and purpose of the component, and (2) one concrete physical design aspect (electric field control, cooling, mechanical stress, or protection).",
        figures: [
          {
            src: "assets/dead_tank_breaker.png",
            title: "Dead-Tank Circuit Breaker (72.5 to 550 kV, Horizontal Grounded Tank)",
            caption: "The interrupter sits inside a grounded horizontal metal tank close to the ground (typically $72.5\\text{ to }550\\text{ kV}$ with 1 to 2 chambers inside; special designs reach $800\\text{ kV}$). The two angled porcelain tubes marked (X) are condenser bushings (insulated feed-throughs that bring the live HV conductor safely into the grounded metal tank), and the wider collars below them house Current Transformers (CTs) on both sides for overlapping protection zones."
          },
          {
            src: "assets/dead_tank_cutaway.png",
            title: "Inside a Dead-Tank Breaker (Closed vs. Open Cutaway)",
            caption: "CIGRE cutaway showing the V-shaped bushings, donut-shaped Bushing Current Transformers (BCTs), $\\text{SF}_6$ gas space, and the cylindrical coaxial interrupter sitting horizontally inside the grounded tank. For a 2-chamber dead-tank design ($550\\text{ to }800\\text{ kV}$), the horizontal tank is made longer and houses two of these identical cylindrical interrupters end-to-end in series, driven simultaneously by a shared insulated rod."
          },
          {
            src: "assets/inner_chamber_cutaway.png",
            title: "Shape of an Inner Interrupter Chamber (Close, Interruption, Open)",
            caption: "Every $\\text{SF}_6$ interrupter chamber is a concentric cylinder: outer main contacts carry normal load current, inner arcing contacts pull the arc inside a green PTFE nozzle, a piston/puffer cylinder compresses $\\text{SF}_6$ to blast hot plasma out the exhaust, and parallel grading capacitors (yellow) equalize voltage when multiple chambers are placed in series."
          },
          {
            src: "assets/live_tank_breaker.png",
            title: "Live-Tank Circuit Breaker (4 Horizontal Chambers, UHV)",
            caption: "The interrupter chambers sit at full line potential on top of vertical porcelain support insulators. Four chambers in series (double-T shape) indicate Ultra High Voltage ($800\\text{ to }1100\\text{ kV}$); grading capacitors are placed in parallel with each chamber so they share the recovery voltage equally."
          },
          {
            src: "assets/double_chamber_breaker.png",
            title: "2-Chamber Live-Tank Breaker (T-Shape, 400 to 550 kV)",
            caption: "Each phase has two horizontal breaking chambers connected in series on top of one vertical support insulator. Splitting the recovery voltage across two shorter gaps is far more efficient than building one giant single gap."
          },
          {
            src: "assets/multi_chamber_diagram.jpg",
            title: "1-Chamber vs. 2-Chamber Architecture (with Grading Capacitors & PIR)",
            caption: "Official ABB/KTH Lecture 9 diagram comparing a 1-chamber vertical breaker (left, up to $300\\text{ kV}$) with a 2-chamber horizontal breaker (right, $400\\text{ to }550\\text{ kV}$). Notice the parallel grading capacitors (9) for equal voltage sharing and pre-insertion resistors (10) to damp switching surges."
          },
          {
            src: "assets/bushing_cutaway.png",
            title: "High-Voltage Condenser Bushing (Cutaway View)",
            caption: "An insulated feed-through that carries a live HV conductor safely through a grounded metal wall (transformer or dead-tank breaker). Ribbed outer porcelain sheds prevent wet surface flashover, the mounting flange bolts to the grounded tank, and the lower extension leaves room for a Current Transformer (CT)."
          },
          {
            src: "assets/bushing_how_it_works.png",
            wide: true,
            title: "How a Condenser Bushing Actually Lowers Electric Field Stress (Side Cutaway)",
            caption: "Why plain insulation fails: the innermost ring has the smallest surface area ($2\\pi r L$), giving the smallest capacitance $C_1$, so in series ($V_i = Q/C_i$) it takes ~45% of the total voltage while the outer layers barely work. By inserting concentric aluminum foils that get progressively shorter as radius grows ($2\\pi r L = \\text{const}$), every layer gets equal capacitance ($C_1 = C_2 = C_3 = C_4$) and equal voltage ($25\\text{ kV}$ each), cutting the peak electric field nearly in half while also spreading voltage evenly along the height."
          },
          {
            src: "assets/bushing_grading.png",
            title: "Top View of a Condenser Bushing: Radial Field Profile",
            caption: "Looking from above at the concentric foil cylinders ($C_1\\text{–}C_5$) between the live central conductor and the grounded flange. Compare the red 'Without Grading' $1/r$ spike right at the conductor against the flatter blue 'With Grading' sawtooth curve."
          },
          {
            src: "assets/protection_zones_loop.png",
            wide: true,
            title: "The Protection Loop: CTs (Sensors) → Protection Relays (Brain) → Circuit Breaker (Muscle)",
            caption: "Why dead-tank breakers mount one Current Transformer (CT) on EACH side of the interrupter: CT 2 feeds the busbar relay (Zone A) while CT 1 feeds the line relay (Zone B). Their overlapping protection zones cover the breaker tank itself so an internal breaker fault (F2) has zero blind spot, while external busbar (F1) and line (F3) faults isolate selectively."
          },
          {
            src: "assets/grading_capacitor.png",
            wide: true,
            title: "What Is a Grading Capacitor? (Enforcing Equal Voltage Sharing Across Series Chambers)",
            caption: "Without grading capacitors, stray capacitance to ground ($C_g$) at the midpoint between series breaking chambers forces Chamber 1 to take ~75% of the voltage and restrike. Bolting large identical grading capacitors ($C_{\\text{grad}} \\gg C_g$, typically $1000\\text{ to }2000\\text{ pF}$) in parallel with each chamber swamps the stray leak and forces an even ~50/50 voltage split."
          },
          {
            src: "assets/pir_how_it_works.png",
            wide: true,
            title: "How a Pre-Insertion Resistor (PIR) Limits Switching Overvoltages",
            caption: "Used when closing (or autoreclosing) a long unloaded overhead line. An auxiliary contact inserts $R \\approx Z_0$ ($300\\text{ to }400\\,\\Omega$) in series for ~10 ms to cut the launched switching wave in half and absorb reflections, before the main breaker contacts close in parallel to bypass the resistor."
          },
          {
            src: "assets/why_waves_ladder.png",
            wide: true,
            title: "Why Switching a Floating Line Uses Wave Physics Instead of Lumped V = RI",
            caption: "Signals travel at most at light speed ($v = 1/\\sqrt{lc} \\approx 300\\text{ m/}\\mu\\text{s}$). As each meter of the distributed $L$-$C$ ladder charges up sequentially, the line pulls a steady current $I = U_0 / Z_0$ (looking like a real resistor $Z_0 = \\sqrt{l/c}$ even though it is lossless) until the wave hits the open end and doubles like water hammer."
          }
        ],
        concepts: [
          {
            heading: "1. How Circuit Breakers Actually Stop Current",
            body: "You cannot instantly force a 40 kA AC current to zero in an inductive grid; doing so would create an enormous voltage ($L\\,\\frac{di}{dt}$). Instead, the breaker pulls its contacts apart (drawing an arc) and continuously cools the arc zone while the current is still flowing: in an $\\text{SF}_6$ puffer or self-blast breaker, pressurized gas is already blasting through the nozzle; in a vacuum interrupter, metal vapor diffuses away into the vacuum chamber. While current is high, the arc's heat overpowers this cooling. When the 50 Hz current naturally approaches zero, the heat input drops to zero and the cooling finally wins, extinguishing the arc. Right after current zero, the gap's Dielectric Recovery Voltage (DRV) must rise faster than the grid's Transient Recovery Voltage (TRV). If $\\text{TRV} > \\text{DRV}$, the arc restrikes."
          },
          {
            heading: "2. Why High Voltage Needs Electric Field Control (Condenser Bushings)",
            body: "Sharp metal edges, stranded cable conductors, and grounded tank walls concentrate electric field lines. In a plain cylinder of insulation around a wire, the innermost ring has the smallest circumference and therefore the smallest capacitance $C_1$, while outer rings have huge capacitances. Because series capacitors share the same charge ($V_i = Q/C_i$), the tiny innermost layer gets overloaded with nearly half of the total voltage while the outer insulation is wasted. A condenser bushing fixes this by wrapping concentric aluminum foil cylinders inside the paper insulation and making each outer foil progressively shorter as its radius grows ($A = 2\\pi r L = \\text{constant}$). That gives every layer the exact same capacitance ($C_1 = C_2 = \\dots = C_n$) so every layer carries an equal share of the voltage, cutting the peak radial electric field nearly in half and stepping the voltage smoothly along the outside porcelain surface."
          },
          {
            heading: "3. What Is a Grading Capacitor (and Why Multi-Chamber Breakers Need Them)?",
            body: "When a $400\\text{ kV}$ or $800\\text{ kV}$ circuit breaker puts 2 or 4 breaking chambers in series, each open contact gap only has a tiny self-capacitance (around $50\\text{ pF}$), while the metal joint between chambers has a larger stray capacitance to ground ($C_g \\approx 100\\text{ pF}$). That stray path leaks capacitive current to ground, so the chamber closest to the live line ends up carrying 70% to 80% of the total voltage and restrikes! A grading capacitor is simply a much larger, known high-voltage capacitor ($C_{\\text{grad}} \\approx 1000\\text{ to }2000\\text{ pF} \\gg C_g$) connected in parallel across each breaking chamber. Because $C_{\\text{grad}}$ is 10 to 20 times larger than $C_g$, it dominates the capacitive voltage divider and forces every open chamber to share the Transient Recovery Voltage (TRV) equally (50/50 for two chambers, 25/25/25/25 for four). In practice, because a small AC current can still pass through the grading capacitors when the breaker is open, substations always place a mechanical disconnector switch in series for safe maintenance."
          },
          {
            heading: "4. Pre-Insertion Resistors (PIR) During Line Closing",
            body: "While arc extinction happens when a breaker opens, a Pre-Insertion Resistor (PIR) protects the grid when a breaker closes onto a long unloaded overhead line (especially during autoreclosing). If the disconnected line still holds a trapped DC charge of $-U_0$ and the breaker closes directly at source peak $+U_0$, it launches a $+2U_0$ travelling step that doubles at the open far end ($+4U_0$), producing $+3U_0$ total voltage. A PIR uses a two-step closing sequence: first, an auxiliary switch inserts a resistor $R \\approx Z_0$ ($300\\text{ to }400\\,\\Omega$) in series with the line for about $10\\text{ ms}$ (half a $50\\text{ Hz}$ cycle), forming a voltage divider ($\\frac{Z_0}{R+Z_0} = \\frac{1}{2}$) that cuts the launched step in half and absorbs returning reflections; second, the main breaker contacts close in parallel to short out (bypass) the resistor so it carries no continuous load current."
          },
          {
            heading: "5. Earth Potential Rise (EPR) During Ground Faults",
            body: "When thousands of amps of L-G fault current flow into a substation grounding grid with resistance $R_e$, the entire substation ground rises to $U_E = I_f R_e$ above remote earth. Humans are not hurt by absolute voltage, they are hurt by voltage differences across their body: Touch voltage $U_{ST}$ (hand to feet), Step voltage $U_{SS}$ (foot to foot), and Transferred potential $U_{TSTE}$ (when an outgoing cable sheath carries $U_E$ outside the substation fence)."
          }
        ],
        recipe: [
          "For every component photo or diagram, structure your answer in 2-3 clear sentences: (1) Exact Name, (2) Main Purpose in the grid, (3) One Design Aspect (insulation, field grading, thermal, or mechanical).",
          "For multi-pole live-tank breakers: 1 chamber up to ~245-300 kV, 2 chambers ~400-550 kV, 4 chambers = UHV (800-1100 kV). Mention grading capacitors in parallel.",
          "For the vertical grounding rod formula $R = \\frac{\\rho}{2\\pi L}\\left(\\ln\\frac{4L}{a} - 1\\right)$: $R$ is grounding resistance [$\\Omega$], $\\rho$ is soil resistivity [$\\Omega\\cdot\\text{m}$], $L$ is rod length [m], and $a$ is rod radius [m]."
        ],
        traps: [
          "Do not just name the component and stop! Half the points (0.5p per item) are specifically for a physical design aspect.",
          "Do not confuse DRV (breaker withstand capability) with TRV (voltage stress imposed by the grid). Safe interruption requires $\\text{DRV} > \\text{TRV}$ at all times."
        ]
      },
      walkthroughs: [
        {
          exam: "Exam 2025-01-08, Problem 1 (5p)",
          title: "Dead-Tank vs. Live-Tank Circuit Breakers & DRV/TRV Curves",
          statement: "Given photos of a dead-tank breaker (with bushing 'a' and CT 'b') and a 4-chamber live-tank breaker, plus a graph showing Curve 1 rising smoothly and Curves 2 (a, b, c) oscillating upward and crossing Curve 1 at marked dots: (a) Name and design of 'a', (b) Name and purpose of 'b', (c) Why 4 breaking gaps and what voltage level?, (d) Explain Curve 1, Curves 2, and the crossing dots.",
          hint: "Think about how current enters a grounded tank (bushing), how protection relays know if a fault is inside or outside the breaker (CTs on both sides), why gaps do not scale linearly, and what happens when system voltage stress beats gap strength.",
          solution: "a) Bushing: insulated feed-through bringing the HV conductor into the grounded dead-tank chamber. Designed with a condenser body (concentric metallic cylinders/foils) for electric field stress grading.\nb) Current Transformer (CT): measures current and feeds protection relays. Having a CT on each side of the breaker lets the protection system tell internal breaker faults apart from external line faults.\nc) Dielectric recovery is not linear with gap length, so at high voltages it is easier to split the recovery voltage across series gaps. Above ~300 kV we use 2 gaps; 4 gaps indicates Ultra High Voltage (UHV), around 800-1100 kV.\nd) Curve 1 is the Dielectric Recovery Voltage (DRV), showing how fast the gap regains insulation strength after current zero. Curves 2 (a, b, c) are Transient Recovery Voltages (TRV) across the contacts. At the crossing dots, $\\text{TRV} > \\text{DRV}$, causing a restrike/reignition that can make the breaker explode."
        },
        {
          exam: "Exam 2024-01-12, Problem 1 (5p)",
          title: "Earth Potential Rise (EPR) & Substation Grounding",
          statement: "A substation experiences an earth fault causing EPR $U_E$. Explain: (a) $U_{ST}$, (b) why grading conductors $S_1$ to $S_3$ lower $U_{ST}$ at point a compared to point b, (c) $U_{SS}$, (d) $U_{TSTE}$ at an outgoing cable end, (e) variables in $R = \\frac{\\rho}{2\\pi L}\\left(\\ln\\frac{4L}{a} - 1\\right)$, (f) importance of the line $X/R$ ratio.",
          hint: "ST = Source Touch, SS = Source Step, TSTE = Transferred Touch. For $X/R$, remember the RL circuit DC time constant $\\tau = L/R$.",
          solution: "a) $U_{ST}$ is Touch Voltage (between a hand touching grounded equipment and feet on the ground).\nb) $S_1$ to $S_3$ are buried potential grading rings connected to the transformer tank/grid. They raise the ground surface potential under the person's feet closer to the tank potential, shrinking the potential difference $U_{ST}$.\nc) $U_{SS}$ is Step Voltage (potential difference between two feet spaced ~1 m apart on the soil surface).\nd) $U_{TSTE}$ is Transferred Potential. If the outgoing cable shield is bonded to the substation ground grid, it carries the high substation potential $U_E$ out to a remote location where local earth is 0 V, creating a lethal touch hazard.\ne) $R$ = grounding resistance [$\\Omega$], $\\rho$ = soil resistivity [$\\Omega\\cdot\\text{m}$], $L$ = vertical rod length [m], $a$ = rod radius [m].\nf) $X/R$ sets the DC offset decay time constant $\\tau = X/(\\omega R)$. High $X/R$ means slow DC decay, higher asymmetric peak fault current (stronger mechanical forces), and delayed current zero crossings for the circuit breaker."
        }
      ],
      quizzes: [
        {
          type: "mcq",
          q: "You see a live-tank circuit breaker with 4 breaking chambers in series per phase. What system voltage level is it designed for?",
          options: ["132 kV (regional distribution)", "220-300 kV (sub-transmission)", "400 kV (standard transmission)", "800-1100 kV (Ultra High Voltage)"],
          answer: 3,
          explain: "1 chamber handles up to ~245-300 kV, 2 chambers are standard for 400-550 kV, and 4 chambers in series are used for UHV (800-1100 kV)."
        },
        {
          type: "mcq",
          q: "In a circuit breaker interruption graph, what happens at the instant the TRV curve crosses above the DRV curve?",
          options: ["Normal successful arc extinction", "A restrike/reignition occurs, risking breaker failure", "The pre-insertion resistor bypasses automatically", "The CT saturates and trips the Buchholz relay"],
          answer: 1,
          explain: "TRV is the voltage stress across the gap and DRV is the gap's recovering withstand strength. If $\\text{TRV} > \\text{DRV}$, dielectric breakdown occurs and the arc reignites."
        },
        {
          type: "mcq",
          q: "Why are inner and outer semicons extruded around XLPE cable insulation?",
          options: ["To reduce the DC resistance of the aluminum core", "To increase the thermal conductivity of the soil", "To form smooth equipotential boundaries and eliminate local electric field enhancements", "To block low-frequency magnetic fields from leaving the cable"],
          answer: 2,
          explain: "Carbon-black-filled semicons smooth out the stranded conductor geometry and form void-free equipotential interfaces with the XLPE insulation."
        }
      ]
    },

    {
      id: "m2",
      number: 2,
      shortTitle: "Ampacity & Thermal",
      title: "Cable & OHL Ampacity and Adiabatic Short-Circuit Heating",
      examSlot: "Problem 2 (5p)",
      appearsIn: "2020, 2022, 2023, 2024 Jan, 2024 Apr, 2025, 2026",
      summary: "Compute steady-state current limits for buried cables and overhead lines, mutual soil heating, and adiabatic fault temperature rise.",
      basics: {
        intro: "Every power cable and overhead line has a hard temperature limit (typically $90\\,^\\circ\\text{C}$ continuous and $250\\,^\\circ\\text{C}$ short-circuit for XLPE cables, or ~$75\\text{–}80\\,^\\circ\\text{C}$ for OHL sag limits). Problem 2 always tests two regimes: (1) Steady-State Ampacity, where heat generated equals heat escaping, and (2) Adiabatic Short-Circuit Heating, where a huge fault lasts ~1 second so no heat escapes and all energy goes into heating the metal conductor.",
        concepts: [
          {
            heading: "1. Buried Cable = Thermal Ohm's Law",
            body: "Heat power $P = I^2 r(T_c)$ [W/m] flows outward through two thermal resistors in series: the cable insulation $T_c$ and the surrounding soil $T_{\\text{soil}}$. Just like $V = I R$ in circuits, the temperature drop is $\\Delta \\theta = (T_c + T_{\\text{soil}})\\,P$. Notice that we must evaluate conductor resistance $r(T_c)$ at the maximum operating temperature (e.g., $90\\,^\\circ\\text{C}$), NOT at $20\\,^\\circ\\text{C}$!"
          },
          {
            heading: "2. Overhead Line = Weather Heat Balance",
            body: "An overhead conductor sits in open air. It gains heat from Joule losses ($I^2 R_{AC}$) and sunlight ($P_{\\text{solar}}$). It loses heat by wind convection ($P_{\\text{conv}}$) and thermal radiation ($P_{\\text{rad}}$). Setting heat in equal to heat out gives $I_{\\max}$. Watch the units: the exam formula sheet gives $P_{\\text{conv}}$ in W/cm with diameter $d$ in cm and wind speed $v$ in cm/s!"
          },
          {
            heading: "3. Adiabatic Short-Circuit Heating (No Heat Escapes)",
            body: "During a 1-second fault, heat does not have time to leave the conductor. The energy balance is $r(T)\\,I^2\\,dt = m c_p\\,dT$. Because resistance grows linearly with temperature, $r(T) = r(T_{\\text{ref}})(1 + \\alpha(T - T_{\\text{ref}}))$, separating variables and integrating gives a natural logarithm. Ignoring $\\alpha$ overestimates how long the cable can survive (or how much fault current it can take)."
          }
        ],
        recipe: [
          "Step 1 (Resistance at $T_{\\max}$): $r_{20} = \\rho_{20} / A$ [$\\Omega$/m], then $r(T_c) = r_{20}(1 + \\alpha(T_c - 20))$. Remember $1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$.",
          "Step 2 (Cable Geometry): Conductor diameter $d_c = 2\\sqrt{A/\\pi}$. Outer jacket diameter $D = d_c + 2t_{\\text{insul}}$.",
          "Step 3 (Thermal Resistances): $T_c = \\frac{\\rho_{\\text{ins}}}{2\\pi}\\ln(D/d_c)$ and $T_{\\text{soil}} = \\frac{\\rho_{\\text{soil}}}{2\\pi}\\ln(4H/D)$. Add $\\ln\\left(1 + (2H/d_{c-c})^2\\right)$ inside the bracket for 3-phase flat mutual heating.",
          "Step 4 (Steady-State Cable Ampacity): $I_{\\max} = \\sqrt{\\frac{T_c - T_a}{r(T_c)(T_{\\text{ins}} + T_{\\text{soil}})}}$.",
          "Step 5 (Adiabatic Fault): $m = \\delta A$ [kg/m]. Use $I_{sc}^2 r_{20} t = \\frac{m c_p}{\\alpha}\\ln\\left(\\frac{1 + \\alpha(T_{\\max} - 20)}{1 + \\alpha(T_i - 20)}\\right)$."
        ],
        traps: [
          "UNIT TRAP in OHL Ampacity: Convert wind speed from m/s to cm/s ($\\times 100$), conductor diameter from mm to cm ($\\div 10$), solar flux from $\\text{W/m}^2$ to $\\text{W/cm}^2$ ($\\div 10{,}000$), and $r(T)$ from $\\Omega$/m to $\\Omega$/cm ($\\div 100$)!",
          "KELVIN TRAP: In $P_{\\text{rad}} = \\varepsilon\\sigma(T^4 - T_a^4)\\pi d$, temperatures MUST be in Kelvin ($+273.15$). In $P_{\\text{conv}}$ and $r(T)$, $^\\circ\\text{C}$ differences are fine.",
          "WHY SIMPLE CABLE MODELS OVERESTIMATE AMPACITY (classic 0.5p–1p question): (1) Soil dries out over time, raising $\\rho_{\\text{soil}}$; (2) Induced circulating currents in single-core metal shields add extra heat; (3) Skin/proximity effects increase AC resistance; (4) Mutual heating from adjacent phases if neglected."
        ]
      },
      walkthroughs: [
        {
          exam: "Exam 2025-01-08, Problem 2 (5p)",
          title: "Comparing OHL vs. Buried Cable Ampacity (240 mm² Al)",
          statement: "Compare a $240\\text{ mm}^2$ aluminum OHL conductor and a $240\\text{ mm}^2$ buried aluminum cable ($t_{\\text{ins}} = 10\\text{ mm}$, $\\rho_{\\text{ins}} = 4\\text{ Km/W}$, depth $H = 1\\text{ m}$, $\\rho_{\\text{soil}} = 2\\text{ Km/W}$). Both limited to $T_{\\max} = 75\\,^\\circ\\text{C}$, ambient/ground $T_a = 30\\,^\\circ\\text{C}$. Weather: solar $= 1000\\text{ W/m}^2$, wind $= 4\\text{ m/s}$, old dirty conductor ($\\varepsilon = \\alpha' = 1$). Find (a) OHL ampacity, (b) Cable ampacity, (c) One reason (b) is an overestimate.",
          hint: "First compute conductor diameter $d = 2\\sqrt{240/\\pi} = 17.5\\text{ mm} = 1.75\\text{ cm}$, and $r(75\\,^\\circ\\text{C})$. Then solve OHL in per-cm units and cable in per-m units.",
          solution: "Conductor diameter: $d_c = 2\\sqrt{240/\\pi} = 17.48\\text{ mm}$ ($1.75\\text{ cm}$).\nResistance at $75\\,^\\circ\\text{C}$: $r_{20} = 0.28\\times 10^{-7} / (240\\times 10^{-6}) = 1.167\\times 10^{-4}\\,\\Omega\\text{/m}$. $r_{75} = 1.167\\times 10^{-4}(1 + 0.00403\\times 55) = 1.425\\times 10^{-4}\\,\\Omega\\text{/m} = 1.425\\times 10^{-6}\\,\\Omega\\text{/cm}$.\n\na) OHL (all per cm): $v = 400\\text{ cm/s}$, $d = 1.75\\text{ cm}$.\n$P_{\\text{conv}} = 15.95\\times 10^{-4}(400\\times 1.75)^{0.462}(75 - 30) = 1.479\\text{ W/cm}$.\n$P_{\\text{rad}} = 1.0\\times 5.67\\times 10^{-12}(348.15^4 - 303.15^4)\\pi(1.75) = 0.195\\text{ W/cm}$.\n$P_{\\text{solar}} = 1.0\\times (1000/10^4)\\times 1.75 = 0.175\\text{ W/cm}$.\n$I_{\\text{OHL}} = \\sqrt{(1.479 + 0.195 - 0.175) / (1.425\\times 10^{-6})} = 1025\\text{ A}$.\n\nb) Cable (per m): $D = 17.5 + 2(10) = 37.5\\text{ mm} = 0.0375\\text{ m}$.\n$T_c = \\frac{4}{2\\pi}\\ln(37.5/17.5) = 0.485\\text{ Km/W}$.\n$T_{\\text{soil}} = \\frac{2}{2\\pi}\\ln(4\\times 1 / 0.0375) = 1.487\\text{ Km/W}$.\n$I_{\\text{cable}} = \\sqrt{\\frac{75 - 30}{1.425\\times 10^{-4}(0.485 + 1.487)}} = 399\\text{ A}$ (official key ~397.4 A).\n\nc) Overestimate reasons: soil drying out increases $\\rho_{\\text{soil}}$, induced screen/sheath losses are ignored, skin effect raises AC resistance, or mutual heating from the other two phases is neglected."
        },
        {
          exam: "Exam 2024-04-03, Problem 2 (5p)",
          title: "Adiabatic Short-Circuit Time: Constant R vs. Temperature-Dependent R(T)",
          statement: "A $400\\text{ mm}^2$ Al cable ($\\rho_{20} = 0.28\\times 10^{-7}\\,\\Omega\\cdot\\text{m}$, $\\alpha = 0.004\\,^\\circ\\text{C}^{-1}$, $\\delta = 2700\\text{ kg/m}^3$, $c_p = 897\\text{ J/kgK}$) carries $I = 2000\\text{ A}$ from $T_i = 60\\,^\\circ\\text{C}$ up to $T_{\\max} = 250\\,^\\circ\\text{C}$. Compute $t_{\\max}$ (a) neglecting $R(T)$, and (b) including $R(T)$.",
          hint: "Compute the rate constant $K_{\\text{rate}} = \\frac{\\rho_{20} I^2}{A^2 \\delta c_p}$. Part (a) is $(T_{\\max} - T_i)/K_{\\text{rate}}$; part (b) uses $\\frac{1}{\\alpha K_{\\text{rate}}}\\ln\\left(\\frac{1+\\alpha(250-20)}{1+\\alpha(60-20)}\\right)$.",
          solution: "$K_{\\text{rate}} = \\frac{0.28\\times 10^{-7}\\times 2000^2}{(400\\times 10^{-6})^2\\times 2700\\times 897} = 0.2890\\,^\\circ\\text{C/s}$.\n\na) Neglecting temperature dependence of $R$:\n$t_{\\max} = (250 - 60) / 0.2890 = 657.4\\text{ s}$.\n\nb) Including $R(T) = R_{20}(1 + \\alpha(T - 20))$:\n$t_{\\max} = \\frac{1}{0.004\\times 0.2890}\\ln\\left(\\frac{1 + 0.004\\times 230}{1 + 0.004\\times 40}\\right) = 865.05\\ln(1.92/1.16) = 435.9\\text{ s}$.\nIncluding $R(T)$ cuts the allowed time by 34% because hotter aluminum has higher resistance!"
        }
      ],
      quizzes: [
        {
          type: "mcq",
          q: "Why does a buried cable usually have a much lower continuous ampacity than an overhead line of the exact same conductor cross-section?",
          options: ["Aluminum has higher resistivity underground", "Soil and thick insulation have much higher thermal resistance than moving air", "Buried cables suffer from solar radiation heating", "Ground temperature is always higher than air temperature"],
          answer: 1,
          explain: "Wind convection cools an OHL very effectively, whereas buried cables must push heat through thick polymer insulation and low-conductivity soil (plus mutual heating from neighboring phases)."
        },
        {
          type: "numeric",
          q: "A $240\\text{ mm}^2$ Al conductor ($\\rho_{20} = 2.8\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$, $\\alpha = 0.00403\\,^\\circ\\text{C}^{-1}$) operates at $90\\,^\\circ\\text{C}$. What is its resistance per km in $\\Omega$/km? (Round to 3 decimals, e.g. 0.150)",
          answer: 0.1496,
          tolerance: 0.005,
          unit: "Ω/km",
          explain: "$r_{20} = 2.8\\times 10^{-8} / (240\\times 10^{-6}) = 0.1167\\,\\Omega\\text{/km}$. At $90\\,^\\circ\\text{C}$: $r_{90} = 0.1167(1 + 0.00403\\times 70) = 0.1496\\,\\Omega\\text{/km}$."
        },
        {
          type: "mcq",
          q: "Which of the following is NOT a valid reason why a basic single-core buried cable thermal calculation overestimates ampacity?",
          options: ["Soil drying out around the hot cable increases thermal resistivity", "Induced circulating currents in the cable metallic screen add extra losses", "Mutual heating from the other two phases in a 3-phase trench", "Using Kelvin instead of Celsius in $(T_c - T_a)$"],
          answer: 3,
          explain: "A temperature difference $(T_c - T_a)$ is identical in Kelvin and Celsius. Soil dry-out, screen losses, and mutual heating are real physical effects that lower true ampacity."
        }
      ]
    },

    {
      id: "m3",
      number: 3,
      shortTitle: "Impedance & Faults",
      title: "Carson Series Impedance Matrix & Stationary Fault Currents",
      examSlot: "Problem 3 (5p)",
      appearsIn: "2020, 2022, 2023, 2024 Jan, 2025, 2026",
      summary: "Build self and mutual impedance matrices with earth return, model bundle conductors, compute L-G and L-L fault currents, and find induced voltages/currents.",
      basics: {
        intro: "When a fault hits a real overhead transmission line, currents do not just flow in neat symmetric phases; they return through the earth and induce voltages in every parallel wire (other phases, parallel lines, and shield wires). Problem 3 uses Carson's simplified earth-return equations directly from the formula sheet.",
        concepts: [
          {
            heading: "1. Earth Return & Carson's Equivalent Depth ($D_{eq}$)",
            body: "Ground is not a perfect conductor. Return current spreads deep into the soil, creating an equivalent return path at depth $D_{eq} = 2H + 658\\sqrt{\\rho_{\\text{soil}}/f}$. At 50 Hz with $\\rho_{\\text{soil}} = 1000\\,\\Omega\\cdot\\text{m}$, $D_{eq}$ is roughly 3000 meters! Earth return also adds an extra resistance term $\\frac{\\omega\\mu_0}{8}d$ to EVERY self and mutual impedance (at 50 Hz, $\\omega\\mu_0/8 \\approx 0.0493\\,\\Omega\\text{/km}$)."
          },
          {
            heading: "2. Bundle Conductors (Duplex / Triplex)",
            body: "At 400 kV, each phase is split into $m = 2$ (duplex) or $m = 3$ (triplex) subconductors to reduce corona and inductance. In the inductance formula, replace single radius $r$ with the equivalent bundle radius $r_{eq} = \\sqrt[m]{m r R_0^{m-1}}$, where $R_0$ is the radius of the circumscribing circle. IMPORTANT: For resistance $r_{\\text{cond}}$, use the TOTAL cross-section area of the phase ($m A_{\\text{sub}}$ if given per subconductor, or the stated total phase area)."
          },
          {
            heading: "3. Three Classic Fault & Induction Equations",
            body: "Once you have $Z_{ii}$ and $Z_{ij}$, every exam question reduces to simple Ohm's law:\n(1) Line-to-Ground (L-G) fault on phase $i$: $I_{LG} = U_{\\text{ph}} / Z_{ii}$ (where $U_{\\text{ph}} = U_{LL}/\\sqrt{3}$).\n(2) Line-to-Line (L-L) fault between phases $i$ and $j$: $I_i = -I_j = I_{LL} = \\frac{U_i - U_j}{Z_{ii} + Z_{jj} - Z_{ij} - Z_{ji}}$. Notice $|U_i - U_j| = U_{LL}$, and the earth resistance terms cancel out in $Z_{ii} - Z_{ij}$!\n(3) Induced voltage on an open wire $k$ (grounded at station, open at fault): $U_{\\text{ind}} = -\\sum_j Z_{kj} I_j$."
          }
        ],
        recipe: [
          "Step 1: Compute $D_{eq} = 2H + 658\\sqrt{\\rho_{\\text{soil}}/f}$. (Using average height $H$ is fine since $658\\sqrt{\\rho/f} \\gg 2H$).",
          "Step 2: Find single conductor radius $r = \\sqrt{A/\\pi}$ (or $d/2$). If bundled ($m > 1$), compute $r_{eq} = \\sqrt[m]{m r R_0^{m-1}}$.",
          "Step 3: Compute $Z_{ii} = \\left(\\frac{\\rho}{A_{\\text{tot}}} + \\frac{\\omega\\mu_0}{8}\\right)d + j\\omega\\frac{\\mu_0}{2\\pi}\\left(\\frac{1}{4} + \\ln\\frac{D_{eq}}{r_{eq}}\\right)d$.",
          "Step 4: Compute Euclidean distance $d_{ij} = \\sqrt{(x_i - x_j)^2 + (y_i - y_j)^2}$ and $Z_{ij} = \\frac{\\omega\\mu_0}{8}d + j\\omega\\frac{\\mu_0}{2\\pi}\\ln\\left(\\frac{D_{eq}}{d_{ij}}\\right)d$.",
          "Step 5: Apply the boundary condition: L-G: $U_{\\text{ph}}/Z_{ii}$; L-L: $U_{LL}/(Z_{ii} + Z_{jj} - 2Z_{ij})$; Phase-to-Shield-Wire: $U_{\\text{ph}}/(Z_{cc} + Z_{ss} - 2Z_{cs})$; Induced open-end voltage: $-Z_{kj}I_j$."
        ],
        traps: [
          "PHASE vs LINE VOLTAGE: Always check whether the given voltage (e.g. 110 kV or 420 kV) is line-to-line $U_{LL}$. For L-G faults, divide by $\\sqrt{3}$! For L-L faults, $|U_a - U_b| = U_{LL}$ directly.",
          "SYMMETRY CHECK (Exam 2026): In an L-L fault between phases $a$ and $c$ where the shield wire sits symmetrically centered above them ($d_{as} = d_{cs}$), $I_a = -I_c$ so $Z_{as}I_a + Z_{cs}I_c = 0$. The induced voltage in the shield wire is ZERO!",
          "SHIELD WIRE RESISTANCE: Steel shield wires have ~10× higher resistivity than aluminum and small diameter. In a phase-to-shield-wire fault (Exam 2026), the shield wire resistance dominates and limits the fault current."
        ]
      },
      walkthroughs: [
        {
          exam: "Exam 2025-01-08, Problem 3 (5p)",
          title: "Parallel 110 kV Lines: L-L Fault, L-G Fault & Induced Open-End Voltage",
          statement: "Two identical 110 kV lines run parallel for 30 km (untransposed, Al $195\\text{ mm}^2$, $\\rho_{\\text{Al}} = 2.8\\times 10^{-8}\\,\\Omega\\cdot\\text{m}$, $\\rho_{\\text{soil}} = 2000\\,\\Omega\\cdot\\text{m}$, $H = 10\\text{ m}$). Distance $d_{ab} = 4\\text{ m}$, distance from phase $c$ to phase $a'$ on the parallel line is $d_{ca'} = 10\\text{ m}$. Find: (a) L-L fault current between $a$ and $b$, (b) L-G fault current on phase $c$, (c) Induced voltage on open-end phase $a'$ during the L-G fault on $c$.",
          hint: "Compute $D_{eq}$ first (~4182 m), then $Z_{11}$, $Z_{12}$ ($d = 4\\text{ m}$), and $Z_{34}$ ($d = 10\\text{ m}$). Use phasor or magnitude formulas carefully.",
          solution: "$D_{eq} = 2(10) + 658\\sqrt{2000/50} = 4182\\text{ m}$, $r = \\sqrt{195\\times 10^{-6}/\\pi} = 7.88\\text{ mm}$.\n\n$Z_{11} = 5.79 + j25.31\\,\\Omega$, $Z_{12}\\,(d=4\\text{ m}) = 1.48 + j13.10\\,\\Omega$, $Z_{34}\\,(d=10\\text{ m}) = 1.48 + j11.38\\,\\Omega$.\n\na) L-L fault ($a$ to $b$): $Z_{\\text{loop}} = 2(Z_{11} - Z_{12}) = 8.62 + j24.42\\,\\Omega$ ($|Z_{\\text{loop}}| = 25.90\\,\\Omega$).\n$I_{LL} = 110\\text{ kV} / 25.90\\,\\Omega = 4.25\\text{ kA}$.\n\nb) L-G fault on phase $c$: $|Z_{33}| = \\sqrt{5.79^2 + 25.31^2} = 25.96\\,\\Omega$.\n$I_{LG} = (110\\text{ kV}/\\sqrt{3}) / 25.96\\,\\Omega = 2.45\\text{ kA}$.\n\nc) Induced voltage on open phase $a'$ (grounded at source end):\n$|U_{oe}| = |Z_{34}|\\cdot |I_{LG}| = 11.47\\,\\Omega \\times 2.45\\text{ kA} = 28.1\\text{ kV}$."
        },
        {
          exam: "Exam 2024-01-12, Problem 3 (5p)",
          title: "Single Conductor vs. Triplex Bundle on a 420 kV Line",
          statement: "A 200 km 420 kV OHL ($800\\text{ mm}^2$ Al total per phase, $\\rho_{\\text{soil}} = 1000\\,\\Omega\\cdot\\text{m}$, $H = 20\\text{ m}$) has a single conductor first, then is split into a triplex bundle ($m=3$, same total area $800\\text{ mm}^2$, circumscribing radius $R_0 = 20\\text{ cm}$). Compare the L-G fault current.",
          hint: "When splitting $800\\text{ mm}^2$ into 3 subconductors, each subconductor has area $800/3\\text{ mm}^2$, so $r_{\\text{sub}} = \\sqrt{(800/3)/\\pi}$. Then compute $r_{eq} = (3 r_{\\text{sub}} R_0^2)^{1/3}$. Resistance stays identical, only inductance drops!",
          solution: "Single conductor: $r = \\sqrt{800\\times 10^{-6}/\\pi} = 15.96\\text{ mm}$. $D_{eq} = 40 + 658\\sqrt{1000/50} = 2983\\text{ m}$.\nTriplex: each subconductor area $= 800/3 = 266.7\\text{ mm}^2$, $r_{\\text{sub}} = 9.21\\text{ mm}$.\n$r_{eq} = (3 \\times 0.00921 \\times 0.20^2)^{1/3} = 0.1034\\text{ m} = 103.4\\text{ mm}$.\nBecause $r_{eq}$ jumps from 16 mm to 103 mm, $\\ln(D_{eq}/r_{eq})$ drops from 12.14 to 10.27 (~15% lower reactance), so the L-G fault current INCREASES by about 17%!"
        }
      ],
      quizzes: [
        {
          type: "mcq",
          q: "What happens to the L-G fault current when a single conductor is replaced by a triplex bundle of the same total cross-sectional area?",
          options: ["It decreases because resistance increases", "It increases because the larger equivalent radius $r_{eq}$ lowers the line inductance", "It stays exactly the same", "It drops to zero because of symmetry"],
          answer: 1,
          explain: "Splitting a conductor into a bundle increases $r_{eq}$ dramatically, which reduces $\\ln(D_{eq}/r_{eq})$ and therefore reduces series reactance $X$, letting more fault current flow."
        },
        {
          type: "mcq",
          q: "During a line-to-line (L-L) fault between outer phases $a$ and $c$ of a flat horizontal tower, what is the induced voltage on a centered shield wire directly above phase $b$?",
          options: ["Maximum possible voltage", "Equal to half the phase voltage", "Zero, because $I_a = -I_c$ and distances $d_{as} = d_{cs}$ cancel out", "Infinite because the shield wire is open"],
          answer: 2,
          explain: "$U_{\\text{ind}} = -(Z_{as}I_a + Z_{cs}I_c)$. Because the shield wire is equidistant from $a$ and $c$, $Z_{as} = Z_{cs}$, and since $I_a = -I_c$, the two induced terms cancel to zero."
        },
        {
          type: "numeric",
          q: "Calculate Carson's equivalent earth return depth $D_{eq}$ [m] for a line at height $H = 15\\text{ m}$ above soil with resistivity $\\rho_{\\text{soil}} = 1000\\,\\Omega\\cdot\\text{m}$ at $f = 50\\text{ Hz}$.",
          answer: 2973,
          tolerance: 20,
          unit: "m",
          explain: "$D_{eq} = 2(15) + 658\\sqrt{1000/50} = 30 + 658(4.4721) = 2972.7\\text{ m}$."
        }
      ]
    },

    {
      id: "m4",
      number: 4,
      shortTitle: "Travelling Waves",
      title: "Travelling Waves, Lightning Strikes & Surge Arrester Protection",
      examSlot: "Problem 4 (5p)",
      appearsIn: "2020, 2022, 2023, 2024 Jan, 2024 Apr, 2026",
      summary: "Calculate wave impedances, reflection/transmission coefficients, Bewley lattice tower-top voltages, and substation surge arrester protection margins.",
      basics: {
        intro: "At 50 Hz, a 30-meter steel tower is just a short circuit to ground. During a microsecond lightning strike or breaker closing, however, the wave travels at nearly the speed of light ($300\\text{ m/}\\mu\\text{s}$), so one end of a line or tower feels a huge voltage BEFORE the other end even knows anything happened! That is why we model lines and towers as distributed $L$-$C$ ladder networks with wave impedance $Z_0$.",
        figures: [
          {
            src: "assets/why_waves_ladder.png",
            wide: true,
            title: "Why Long Lines Obey Wave Physics Instead of Ordinary Lumped V = RI",
            caption: "Every meter of wire has tiny series inductance $l\\,dx$ and shunt capacitance $c\\,dx$. Charging each meter sequentially at speed $v = 1/\\sqrt{lc}$ draws a steady current $I = (c\\cdot v)U_0 = U_0 / Z_0$, so the untouched line acts like a real resistor $Z_0 = \\sqrt{l/c}$ until the wave hits the far end and reflects."
          }
        ],
        concepts: [
          {
            heading: "0. Why Waves Instead of Ordinary Lumped V = RI (or a Single Capacitor)?",
            body: "Ordinary lumped circuit rules ($V = RI$ or a single capacitor $C$) secretly assume that when a switch closes, voltage appears everywhere on the wire at the exact same instant. On a 300 km transmission line, electricity cannot beat the speed of light ($v = 1/\\sqrt{lc} \\approx 300\\text{ m/}\\mu\\text{s}$), so it takes $1000\\,\\mu\\text{s}$ ($1\\text{ ms}$) for the far end to even learn the switch closed! Rather than being one giant lumped capacitor (which would draw infinite current at $t = 0$), every meter of wire has both tiny series inductance $l\\,dx$ and tiny capacitance to ground $c\\,dx$. The voltage propagates down this $L$-$C$ ladder like falling dominoes: every second it charges a fresh length $v$ of capacitance ($c\\cdot v$) to voltage $U_0$, requiring steady current $I = (c\\cdot v)U_0 = \\sqrt{c/l}\\,U_0 = U_0 / Z_0$. That is why an open, lossless line acts just like a resistor $Z_0 = \\sqrt{l/c}$ during a transient (storing energy into fields instead of heat), and why hitting the open end produces a 'water hammer' reflection that doubles the voltage!"
          },
          {
            heading: "1. Wave Impedance & Parallel Injection",
            body: "An overhead wire of radius $r$ at height $H$ has wave impedance $Z_0 = \\sqrt{l/c} \\approx 60\\ln(2H/r)$ [$\\Omega$] (typically 300–500 $\\Omega$). When lightning injects current $I_0$ into the middle of a wire, the current splits in half ($I_0/2$ left, $I_0/2$ right), creating voltage waves $u_0 = \\frac{Z_0}{2}I_0$. If it strikes a tower top connected to two shield wires and the tower ($Z_t$), the effective impedance is $Z_{\\text{eff}} = Z_t \\parallel Z_s \\parallel Z_s$, so $u_0 = Z_{\\text{eff}} I_0$."
          },
          {
            heading: "2. Reflection & Transmission (Bewley Lattice)",
            body: "Whenever a voltage wave travelling in medium $Z_1$ hits a boundary with impedance $Z_2$, part reflects back with $\\beta_{12} = \\frac{Z_2 - Z_1}{Z_1 + Z_2}$ and part transmits forward with $\\alpha_{12} = \\frac{2Z_2}{Z_1 + Z_2} = 1 + \\beta_{12}$. Two special limits to memorize: an OPEN circuit ($Z_2 = \\infty$) doubles the voltage ($\\beta = +1, \\alpha = 2$); a SHORT circuit ($Z_2 = 0$) inverts it ($\\beta = -1, \\alpha = 0$)."
          },
          {
            heading: "3. Surge Arrester Distance Rule in Substations",
            body: "In Exams 2022, 2023, and 2024 Apr, a ramp wave with steepness $s$ [$\\text{kV/}\\mu\\text{s}$] enters a substation busbar with a surge arrester (protection level $U_p$) placed at distance $d$ from an open-end transformer ($Z = \\infty$). Even after the arrester clamps the busbar at $U_p$, the wave continues for travel time $\\tau = d/v$ to the transformer, reflects (doubling), and returns to the arrester. As long as the ramp is still rising, the maximum transformer voltage is $U_{\\max} = U_p + 2 s \\tau$ (capped at $2U_p$ or $2U_{\\text{peak}}$)."
          }
        ],
        recipe: [
          "Tower-Top Lattice (Exam 2020, 2024 Jan, 2026): (1) Find initial tower wave $u_{t0} = Z_{\\text{eff}} I_0$ (strike on tower) or $u_{t0} = \\alpha_{st} u_{\\text{inc}}$ (strike on shield wire mid-span). (2) Find ground reflection $\\beta_g = (R_e - Z_t)/(R_e + Z_t)$. (3) Find tower-top reflection $\\beta_{\\text{top}} = (Z_{\\text{above}} - Z_t)/(Z_{\\text{above}} + Z_t)$, where $Z_{\\text{above}}$ is $Z_s$ (end tower) or $Z_s/2$ (middle tower). (4) Every $2\\tau_t$, add the round-trip wave contribution!",
          "Substation Busbar with Parallel Incoming Lines: If a wave $u_{\\text{inc}}$ arrives on one line ($Z_1$) and meets a busbar with a second parallel line ($Z_2$) plus transformer branch, check the transmission coefficient at the busbar junction before propagating to the open transformer."
        ],
        traps: [
          "END TOWER vs. MIDDLE TOWER: Check the figure carefully! In Exam 2026, the last tower next to the substation has NO shield wire continuing to the right, so the wave from the shield wire sees ONLY $Z_t$ at the tower top ($\\alpha = \\frac{2Z_t}{Z_s + Z_t}$), and going back up the tower sees only one shield wire $Z_s$!",
          "OPEN-END VOLTAGE DOUBLING: At an open transformer ($Z = \\infty$), the voltage is $2 u_{\\text{transmitted}}$ (incoming + reflected), NOT just $u_{\\text{transmitted}}$."
        ]
      },
      walkthroughs: [
        {
          exam: "Exam 2024-01-12 & 2020-01-09, Problem 4 (5p)",
          title: "Lightning Strike to Shield Wire Endpoint Tower (Bewley Lattice)",
          statement: "A 10 kA step lightning current hits a tower ($Z_t = 60\\,\\Omega$, $R_e = 0$) at the endpoint of a shield wire ($Z_s = 480\\,\\Omega$, diameter 16 mm). (a) Verify $Z_s = 480\\,\\Omega$, (b) Find initial peak voltage at tower top, (c) Plot tower top voltage from $t = 0$ to $10\\tau_t$.",
          hint: "With $R_e = 0$, $\\beta_g = -1$, so each round trip flips sign and decays by $|\\beta_{\\text{top}}|$.",
          solution: "a) $Z_s = 60\\ln(2H/r)$. With $r = 0.008\\text{ m}$ and $H \\approx 12\\text{ m}$, $60\\ln(24/0.008) = 480.4\\,\\Omega$.\n\nb) Using two parallel shield wires ($Z_{\\text{above}} = Z_s/2 = 240\\,\\Omega$, as in the 2020 key): $Z_{\\text{eff}} = 60 \\parallel 240 = 48\\,\\Omega$, giving $u_0 = 480\\text{ kV}$. (With 1 shield wire: $Z_{\\text{eff}} = 60 \\parallel 480 = 53.3\\,\\Omega$, $u_0 = 533\\text{ kV}$.)\n\nc) With $Z_{\\text{above}} = 240\\,\\Omega$: $\\beta_g = (0 - 60)/(0 + 60) = -1$ and $\\beta_{\\text{top}} = (240 - 60)/(240 + 60) = +0.6$.\nAt $t = 0$: $U = 480\\text{ kV}$.\nAt $t = 2\\tau_t$: $U = 480 + (-480)(1 + 0.6) = -288\\text{ kV}$.\nAt $t = 4\\tau_t$: $U = -288 + (+288)(1.6) = +172.8\\text{ kV}$.\nAs $t \\to \\infty$, $U_\\infty = 0\\text{ kV}$ because $R_e = 0$ shorts the tower top to ground in steady state."
        },
        {
          exam: "Exam 2024-04-03, Problem 4 (5p)",
          title: "Surge Arrester Protecting a 350 kV Substation Busbar",
          statement: "A busbar has two incoming parallel transmission lines ($Z_0$ each) and a branch to an open-circuit transformer ($Z = \\infty$). An incoming ramp transient on one line has steepness $s = 1000\\text{ kV/}\\mu\\text{s}$ and time to peak $t_p = 2\\,\\mu\\text{s}$ (peak = 2000 kV). Find the max voltage at the transformer (a) without surge arrester, (b) with a surge arrester ($U_p = 500\\text{ kV}$) at the busbar.",
          hint: "At the busbar, check the reflection/transmission into the open transformer stub, and remember that a surge arrester at distance $d$ (travel time $\\tau = d/v$) limits the open transformer to $U_{\\max} = \\min(2U_p,\\, U_p + 2 s \\tau)$.",
          solution: "Without arrester: the incoming wave on line 1 meets line 2 ($Z_0$) in parallel at the busbar. With a short transformer stub, reflections at the open transformer double the voltage before returning to the busbar.\nWith an arrester at the busbar clamping at $U_p = 500\\text{ kV}$: the transformer sits at distance $d$ (travel time $\\tau = d/v$) from the arrester. Before the reflected clamping wave from the arrester reaches the transformer, the transformer voltage rises to $U_{\\max} = U_p + 2 s_{\\text{eff}} \\tau$ (capped at $2 U_p$). Try different distances $d$ in Lab 4B!"
        }
      ],
      quizzes: [
        {
          type: "mcq",
          q: "A voltage wave of $+100\\text{ kV}$ travelling on an overhead line hits an open circuit breaker ($Z_2 = \\infty$). What is the total voltage at the open breaker terminal?",
          options: ["$0\\text{ kV}$", "$+100\\text{ kV}$", "$+150\\text{ kV}$", "$+200\\text{ kV}$"],
          answer: 3,
          explain: "At an open end, $\\beta = +1$ and $\\alpha = 2$. The reflected wave ($+100\\text{ kV}$) adds to the incoming wave ($+100\\text{ kV}$) to produce $+200\\text{ kV}$."
        },
        {
          type: "numeric",
          q: "Estimate the wave impedance $Z_0$ [$\\Omega$] of a shield wire with diameter $15\\text{ mm}$ (radius $7.5\\text{ mm}$) hanging at height $H = 18\\text{ m}$ above ground.",
          answer: 508.6,
          tolerance: 8,
          unit: "Ω",
          explain: "$Z_0 = 60\\ln(2H/r) = 60\\ln(36/0.0075) = 60\\ln(4800) = 508.6\\,\\Omega$."
        },
        {
          type: "mcq",
          q: "During autoreclosing of an overhead line with trapped charge $-U_0$, closing the breaker at peak source voltage $+U_0$ creates what maximum theoretical voltage at the remote open end?",
          options: ["$1U_0$", "$2U_0$", "$3U_0$", "$4U_0$"],
          answer: 2,
          explain: "The breaker launches a step of $+2U_0$ (from $-U_0$ to $+U_0$). That $+2U_0$ step doubles to $+4U_0$ at the open end. Adding the initial trapped voltage $-U_0$ gives $+3U_0$."
        }
      ]
    },

    {
      id: "m5",
      number: 5,
      shortTitle: "Ferranti & Risk",
      title: "Long-Line Equations, Ferranti Effect & Insulation Coordination",
      examSlot: "Problem 5 (5p)",
      appearsIn: "2020, 2022, 2023, 2024 Jan, 2024 Apr, 2025, 2026",
      summary: "Use lossless ABCD matrices to compute Ferranti voltage rise, charging currents, cascaded cables, shunt reactor sizing, and statistical flashover risk integrals.",
      basics: {
        intro: "Problem 5 almost always tests one of two high-yield topics (and sometimes both appear as Problems 4 and 5): (A) The Ferranti Effect in long cables or lines using the lossless ABCD matrix, and (B) Statistical Insulation Coordination using the risk integral $R = \\int_0^\\infty f(U) P(U)\\,dU$.",
        concepts: [
          {
            heading: "1. Why Open Cables Raise Voltage (The Ferranti Effect)",
            body: "A long cable has huge capacitance to ground. Even with no load at the far end ($I_B = 0$), charging current must flow through the cable's series inductance to charge that capacitance. Leading capacitive current flowing through an inductance causes a voltage RISE instead of a drop! Using the lossless ABCD matrix ($\\gamma = j\\beta$, $\\beta = \\omega\\sqrt{lc}$), we get $U_A = \\cos(\\beta d)\\,U_B$, so $U_B = U_A / \\cos(\\beta d) > U_A$."
          },
          {
            heading: "2. The Magic Coaxial Cable Shortcut",
            body: "For any coaxial cable, $c = \\frac{2\\pi\\varepsilon_r\\varepsilon_0}{\\ln(r_2/r_1)}$ and $l = \\frac{\\mu_0}{2\\pi}\\ln(r_2/r_1)$. When you multiply $l\\cdot c$, the $\\ln(r_2/r_1)$ cancels completely! So $\\sqrt{lc} = \\sqrt{\\varepsilon_r}/c_0$, and $\\beta = \\omega\\sqrt{\\varepsilon_r}/c_0$. That means the Ferranti voltage rise of a uniform lossless cable depends ONLY on length $d$, frequency $f$, and relative permittivity $\\varepsilon_r$!"
          },
          {
            heading: "3. Statistical Risk of Flashover (Insulation Coordination)",
            body: "Overvoltages are random (probability density $f(U)$, where total area under $f(U)$ must equal 1). Insulation strength is also random (cumulative flashover probability $P(U)$, where BIL is defined as the voltage with $P(U) = 0.10 = 10\\%$ flashover probability). The overall risk of flashover is the overlap integral $R = \\int_0^\\infty f(U) P(U)\\,dU$. Installing an ideal surge arrester with protection level $U_p$ cuts off all voltages above $U_p$, replacing the upper integral limit with $U_p$."
          }
        ],
        recipe: [
          "Ferranti Open-End Voltage: $U_B / U_A = 1 / \\cos(\\beta d)$, where $\\beta = 2\\pi f \\sqrt{lc}$. Watch radians vs. degrees on your calculator!",
          "Open-End Charging Current: $I_A = j\\frac{U_A}{Z_c}\\tan(\\beta d)$. Note: opening this small capacitive current is tricky for a breaker because small current extinguishes at a small contact gap, risking restrike!",
          "Short-Circuit at B ($U_B = 0$): $I_B = \\frac{U_A}{j Z_c \\sin(\\beta d)}$, and $I_A = \\frac{U_A}{j Z_c \\tan(\\beta d)}$. Thevenin impedance seen from B is $Z_{\\text{th}} = j Z_c \\tan(\\beta d)$.",
          "Cascaded Cables (Exam 2025): Multiply the two ABCD matrices! $\\frac{U_A}{U_B} = \\cos(\\beta_1 d_1)\\cos(\\beta_2 d_2) - \\frac{Z_{c1}}{Z_{c2}}\\sin(\\beta_1 d_1)\\sin(\\beta_2 d_2)$.",
          "Risk Integral: Always verify $\\int f(u)\\,du = 1$ first. If transforming from lightning current $f(i)$ via $u = \\frac{Z_0}{2}i$, remember $f(u) = f(i(u))\\cdot \\frac{2}{Z_0}$ so the area stays 1!"
        ],
        traps: [
          "RADIANS vs DEGREES: $\\beta d$ is in RADIANS! Plugging radians into a calculator set to DEG is the #1 way students lose 3 points on Problem 5.",
          "TRANSFORMING $f(i)$ TO $f(u)$: When stretching the horizontal axis from current $i$ to voltage $u = k i$, you MUST divide the vertical height of $f(i)$ by $k$ so that $\\int f(u)\\,du = 1$.",
          "SHUNT REACTOR COMPENSATION (Exam 2024 Jan): Adding an inductor $L$ at the open end B sets $I_B = U_B / (j\\omega L)$. Plugging into $U_A = \\cos(\\beta d)U_B + j Z_c \\sin(\\beta d)I_B$ and setting $U_B = U_A$ gives $L = \\frac{Z_c \\sin(\\beta d)}{\\omega(1 - \\cos(\\beta d))}$."
        ]
      },
      walkthroughs: [
        {
          exam: "Exam 2025-01-08, Problem 5 (5p)",
          title: "100 km 220 kV Cable Ferranti Effect (Uniform vs. Cascaded XLPE + Oil-Paper)",
          statement: "A 100 km 220 kV 50 Hz cable ($1000\\text{ mm}^2$, 20 mm XLPE insulation, $\\varepsilon_r = 2$) is unloaded. (a) Find the voltage rise at the open end. (b) Replace the second 50 km with oil-paper cable of identical dimensions but $\\varepsilon_r = 4$ (twice the capacitance). Find the new voltage rise.",
          hint: "For (a), $\\beta = \\omega\\sqrt{2}/3\\times 10^8$. For (b), multiply the two ABCD matrices: note $Z_{c1}/Z_{c2} = \\sqrt{\\varepsilon_{r2}/\\varepsilon_{r1}} = \\sqrt{2}$!",
          solution: "a) $\\beta_1 = 2\\pi(50)\\sqrt{2} / (3\\times 10^8) = 1.481\\times 10^{-6}\\text{ rad/m}$.\n$\\beta_1 d = 0.1481\\text{ rad}$.\n$U_B/U_A = 1/\\cos(0.1481) = 1.0111 \\Rightarrow +1.11\\%$ voltage rise.\n\nb) Section 1 (50 km, $\\varepsilon_r=2$): $\\theta_1 = 0.07405\\text{ rad}$.\nSection 2 (50 km, $\\varepsilon_r=4$): $\\theta_2 = 0.10472\\text{ rad}$, and $Z_{c1}/Z_{c2} = \\sqrt{2}$.\nFrom $M_1 M_2$ with $I_B = 0$:\n$U_A/U_B = \\cos(0.07405)\\cos(0.10472) - \\sqrt{2}\\sin(0.07405)\\sin(0.10472) = 0.99180 - 0.01094 = 0.98086$.\n$U_B/U_A = 1/0.98086 = 1.0195 \\Rightarrow +1.95\\%$ voltage rise!"
        },
        {
          exam: "Exam 2025-01-08, Problem 4 (5p)",
          title: "Statistical Risk of Flashover & Ideal Surge Arrester Sizing",
          statement: "Switching overvoltages follow $f(U) = -1.25\\times 10^{-5}(U - 400)$ for $0 \\le U \\le 400\\text{ kV}$. Bushing flashover probability is a step function: $P(U) = 0$ for $U \\le 300\\text{ kV}$, $P(U) = 1$ for $U > 300\\text{ kV}$. (a) Find the risk $R$. (b) Find the required protection level $U_p$ of an ideal surge arrester so $R < 0.005$.",
          hint: "Integrate $f(U)$ from 300 to 400 for part (a). For part (b), integrate from 300 to $U_p$ and set equal to $0.005$.",
          solution: "a) $R = \\int_{300}^{400} 1.25\\times 10^{-5}(400 - U)\\,dU$.\nThis is a triangle of base 100 and height $1.25\\times 10^{-5}\\times 100 = 0.00125$:\n$R = \\frac{1}{2}(100)(0.00125) = 0.0625 = 6.25\\%$.\n\nb) With an ideal arrester at $U_p$ ($300 < U_p < 400$):\n$0.005 = 1.25\\times 10^{-5}[400U - 0.5U^2]_{300}^{U_p} \\Rightarrow U_p^2 - 800U_p + 150800 = 0$.\n$U_p = 400 - \\sqrt{160000 - 150800} = 400 - 95.92 = 304.1\\text{ kV}$."
        }
      ],
      quizzes: [
        {
          type: "mcq",
          q: "In a lossless coaxial cable, if you double the insulation thickness (keeping $\\varepsilon_r$ and length $d$ fixed), what happens to the Ferranti voltage rise $U_B / U_A$?",
          options: ["It doubles", "It is cut in half", "It stays unchanged because $\\ln(r_2/r_1)$ cancels in $l\\cdot c$", "It becomes zero"],
          answer: 2,
          explain: "$l$ is proportional to $\\ln(r_2/r_1)$ and $c$ is inversely proportional to $\\ln(r_2/r_1)$. In $\\beta = \\omega\\sqrt{lc}$, the geometry cancels out completely!"
        },
        {
          type: "numeric",
          q: "An unloaded 100 km lossless cable has $\\varepsilon_r = 2.3$ at $f = 50\\text{ Hz}$. What is the open-end voltage rise in percent (e.g., enter 1.28 for +1.28%)?",
          answer: 1.28,
          tolerance: 0.08,
          unit: "%",
          explain: "$\\beta = 2\\pi(50)\\sqrt{2.3}/(3\\times 10^8) = 1.588\\times 10^{-6}\\text{ rad/m}$. $\\beta d = 0.1588\\text{ rad}$. $1/\\cos(0.1588) = 1.01275$, which is $+1.28\\%$."
        },
        {
          type: "mcq",
          q: "Why can opening a circuit breaker on an unloaded long cable (small capacitive charging current) be more dangerous than opening a moderate inductive load?",
          options: ["The cable melts immediately", "Small current interrupts at a tiny contact gap, so the recovering voltage can easily cause a restrike", "Capacitive current has no zero crossings", "The Ferranti effect reverses the grid frequency"],
          answer: 1,
          explain: "A small current is easily extinguished when the contacts have barely opened. Half a cycle later, the trapped cable charge plus reversed source voltage puts ~$2U_0$ across that tiny gap, risking a restrike."
        }
      ]
    },

    {
      id: "m6",
      number: 6,
      shortTitle: "Capacitive Transients",
      title: "Transient Voltage Distribution in Windings, MOVs & CVTs",
      examSlot: "Problem 6 (5p)",
      appearsIn: "2022, 2023, 2024 Jan, 2024 Apr, 2025, 2026",
      summary: "Derive the second-order ODE for capacitive ladders, compute non-uniform disc stresses in transformers and ZnO surge arresters, and find stray capacitance errors in CVTs.",
      basics: {
        intro: "Problem 6 is almost always the exact same differential equation dressed up in three different disguises: a transformer disc winding (2023, 2026), a stacked ZnO Metal Oxide Varistor surge arrester in an $\\text{SF}_6$ tank (2022, 2024 Jan, 2025), or a Capacitive Voltage Transformer (2024 Apr). Once you master this one ODE, you own Problem 6.",
        concepts: [
          {
            heading: "1. Why Stray Ground Capacitance Breaks Linear Voltage Sharing",
            body: "Ideally, if you stack 100 identical discs in series, each disc should carry 1% of the voltage. During a fast lightning transient, however, current cannot flow through winding inductance; it only flows through capacitances. Every disc has a small stray capacitance to the grounded tank ($c_g$). That stray capacitance leaks current out to ground along the stack, so the top discs carry much more current (and therefore much more voltage!) than the bottom discs."
          },
          {
            heading: "2. The Universal ODE (Memorize the 3-Line Derivation!)",
            body: "Take a slice $dx$ along the stack ($x = 0$ at ground, $x = L$ at HV terminal). Current flowing down the series capacitance is $i(x) = j\\omega c_s \\frac{du}{dx}$. By KCL, the change in series current $\\frac{di}{dx}$ equals the shunt current leaking to ground: $\\frac{di}{dx} = j\\omega c_g u(x)$. Combining them gives $\\frac{d^2u}{dx^2} - \\alpha^2 u = 0$, where $\\alpha = \\sqrt{c_g / c_s}$ [1/m]."
          },
          {
            heading: "3. The Solution & What $\\alpha L$ Means",
            body: "With grounded bottom $u(0) = 0$ and HV top $u(L) = U_0$, the exact solution is $u(x) = U_0 \\frac{\\sinh(\\alpha x)}{\\sinh(\\alpha L)}$. Look at the dimensionless number $\\alpha L = \\sqrt{C_{g,\\text{tot}} / C_{s,\\text{tot}}}$: if $\\alpha L \\ll 1$, $\\sinh(\\alpha x)$ is nearly a straight line (uniform sharing). If $\\alpha L$ is large (e.g., 2 to 5), almost all the surge voltage piles up on the top few discs!"
          }
        ],
        recipe: [
          "Step 1 (Shunt capacitance per meter, $c_g$ [F/m]): Coaxial cylinder formula $c_g = \\frac{2\\pi\\varepsilon_{r,\\text{ext}}\\varepsilon_0}{\\ln(R_{\\text{tank}}/r_{\\text{disc}})}$. Total $C_g = c_g L$.",
          "Step 2 (Series capacitance, $c_s$ [$\\text{F}\\cdot\\text{m}$]): Parallel-plate capacitance of ONE disc/gap is $C_{\\text{disc}} = \\varepsilon_{r,\\text{disc}}\\varepsilon_0 A / t_{\\text{disc}}$. If $N$ discs are spread over height $L$, total $C_{s,\\text{tot}} = C_{\\text{disc}}/N$, and $c_s = C_{s,\\text{tot}} L = C_{\\text{disc}}(L/N)$ [$\\text{F}\\cdot\\text{m}$].",
          "Step 3 (Compute $\\alpha$ [1/m]): $\\alpha = \\sqrt{c_g / c_s}$. Double-check that $\\alpha L = \\sqrt{C_{g,\\text{tot}} / C_{s,\\text{tot}}}$ is dimensionless.",
          "Step 4 (Top Disc vs. Bottom Disc Voltage): $\\Delta U_{\\text{top}} = U_0\\left(1 - \\frac{\\sinh(\\alpha(L - h_{\\text{disc}}))}{\\sinh(\\alpha L)}\\right)$ and $\\Delta U_{\\text{bot}} = U_0\\frac{\\sinh(\\alpha h_{\\text{disc}})}{\\sinh(\\alpha L)}$.",
          "Step 5 (Surface Field Limit & $C_{eq}$): Max field at top ($x=L$) is $E_{\\max} = \\left.\\frac{du}{dx}\\right|_{x=L} = U_0 \\alpha \\coth(\\alpha L)$. Equivalent capacitance is $C_{eq} = c_s \\alpha \\coth(\\alpha L) = \\sqrt{c_g c_s}\\coth(\\alpha L)$."
        ],
        traps: [
          "UNITS OF $c_s$: Series capacitance is in [$\\text{F}\\cdot\\text{m}$], NOT [F/m]! Why? Putting capacitors in series makes total capacitance SMALLER as length $L$ grows ($C_{s,\\text{tot}} = c_s / L$). Always verify $\\alpha L = \\sqrt{C_{g,\\text{tot}} / C_{s,\\text{tot}}}$!",
          "PRESSBOARD vs DISC PITCH (Exam 2026): In a transformer winding, the pressboard sheet is thinner (e.g. 5 mm) than the disc-to-disc pitch (e.g. 20 mm). Use the pressboard thickness (5 mm) for $C_{\\text{disc}}$, and the pitch ($L/N = 20\\text{ mm}$) when scaling $c_s = C_{\\text{disc}}\\times \\text{pitch}$!",
          "COORDINATE DIRECTION: Always state clearly whether $x = 0$ is at ground ($u(x) = U_0\\frac{\\sinh(\\alpha x)}{\\sinh(\\alpha L)}$) or at HV ($u(x) = U_0\\frac{\\sinh(\\alpha(L-x))}{\\sinh(\\alpha L)}$). Putting $x = 0$ at ground makes the math cleaner."
        ]
      },
      walkthroughs: [
        {
          exam: "Exam 2024-01-12 & 2022-01-11, Problem 6 (5p)",
          title: "Stacked ZnO MOV Surge Arrester in SF6 Tank",
          statement: "100 identical ZnO discs (thickness 10 mm, diameter 80 mm, $\\varepsilon_r = 30$) are stacked (total height $L = 1.0\\text{ m}$) inside a grounded cylindrical $\\text{SF}_6$ tank (inner radius 30 cm, $\\varepsilon_{r,\\text{SF6}} = 1$). (a) Find the voltage distribution $u(x)$ for a fast surge $U_0$. (b) Find max $U_0$ so the surface electric field along the arrester does not exceed $5\\text{ kV/mm}$.",
          hint: "Compute $c_g$ from coaxial cylinder ($R=30\\text{ cm}, r=4\\text{ cm}$), $C_{\\text{disc}}$ from parallel plate, $c_s = C_{\\text{disc}}\\times 0.01\\text{ m}$, then $\\alpha = \\sqrt{c_g/c_s}$. Max field is at $x=L$: $E_{\\max} = U_0\\alpha\\coth(\\alpha L)$.",
          solution: "$L = 100 \\times 0.01 = 1.0\\text{ m}$, $r = 0.04\\text{ m}$, $A = \\pi(0.04)^2 = 5.027\\times 10^{-3}\\text{ m}^2$.\n\n$c_g = \\frac{2\\pi(1)(8.854\\times 10^{-12})}{\\ln(0.30/0.04)} = 27.61\\text{ pF/m}$.\n$C_{\\text{disc}} = \\frac{30(8.854\\times 10^{-12})(5.027\\times 10^{-3})}{0.01} = 133.5\\text{ pF}$.\n$c_s = C_{\\text{disc}}(L/N) = 1.335\\text{ pF}\\cdot\\text{m}$.\n$\\alpha = \\sqrt{27.61/1.335} = 4.548\\text{ m}^{-1}$.\n\na) $u(x) = U_0\\frac{\\sinh(4.548x)}{\\sinh(4.548)}$ for $0 \\le x \\le 1\\text{ m}$.\n\nb) $E_{\\max} = U_0\\alpha\\coth(\\alpha L) = U_0(4.548)(1.0002) = 4.549\\,U_0\\text{ [V/m]}$.\nSetting $E_{\\max} = 5\\text{ kV/mm} = 5000\\text{ kV/m}$ gives $U_{0,\\max} = 5000/4.549 = 1099\\text{ kV}$."
        },
        {
          exam: "Exam 2024-04-03, Problem 6 (5p)",
          title: "Capacitive Voltage Transformer (CVT) Stray Capacitance Error",
          statement: "A CVT divides $420/\\sqrt{3}\\text{ kV}$ down to $12/\\sqrt{3}\\text{ kV}$ (ideal ratio 1:35). High-voltage stack $C_1 = 2000\\text{ pF}$, total stray capacitance to ground $C_g = 20\\text{ pF}$. (a) Find ideal $C_2$. (b) Find ratio $(U_2/U_1)_{\\text{with }C_g} / (U_2/U_1)_{\\text{ideal}}$.",
          hint: "Ideal divider: $U_2/U_1 = C_1/(C_1+C_2) = 1/35 \\Rightarrow C_2 = 34C_1$. With stray $C_g$, $\\alpha L = \\sqrt{C_g/C_1} = 0.1$. Current reaching $C_2$ at bottom ($x=0$) scales by $\\alpha L / \\sinh(\\alpha L)$.",
          solution: "a) Ideal capacitive divider: $\\frac{C_1}{C_1 + C_2} = \\frac{1}{35} \\Rightarrow C_2 = 34 C_1 = 68\\text{ nF}$.\n\nb) $\\alpha L = \\sqrt{C_g / C_1} = \\sqrt{20/2000} = 0.10$.\nSince $U_2 \\ll U_1$, $u(x) \\approx U_1\\frac{\\sinh(\\alpha x)}{\\sinh(\\alpha L)}$. Current entering $C_2$ at $x=0$ is $i(0) = j\\omega c_s \\left.\\frac{du}{dx}\\right|_{x=0} = j\\omega c_s \\frac{U_1\\alpha}{\\sinh(\\alpha L)}$, compared to $i_{\\text{ideal}} = j\\omega(c_s/L)U_1$.\nError ratio $= \\frac{\\alpha L}{\\sinh(\\alpha L)} = \\frac{0.10}{\\sinh(0.10)} = 0.9983$ ($-0.17\\%$ error)."
        }
      ],
      quizzes: [
        {
          type: "mcq",
          q: "In a transformer disc winding exposed to a fast lightning surge, which discs experience the highest voltage stress?",
          options: ["The bottom discs near ground", "The middle discs", "All discs share the voltage equally", "The top discs closest to the high-voltage terminal"],
          answer: 3,
          explain: "Stray capacitance to ground shunts current away from lower discs, so the top discs carry the largest capacitive current and therefore the steepest voltage drop."
        },
        {
          type: "numeric",
          q: "A stacked arrester has total series capacitance $C_{s,\\text{tot}} = 2.0\\text{ pF}$ and total stray capacitance to ground $C_{g,\\text{tot}} = 32\\text{ pF}$. What is the dimensionless parameter $\\alpha L$?",
          answer: 4.0,
          tolerance: 0.05,
          unit: "",
          explain: "$\\alpha L = \\sqrt{C_{g,\\text{tot}} / C_{s,\\text{tot}}} = \\sqrt{32 / 2.0} = \\sqrt{16} = 4.0$."
        },
        {
          type: "mcq",
          q: "What are the correct units of the distributed series capacitance $c_s$ in the ODE $\\frac{d^2u}{dx^2} = \\frac{c_g}{c_s}u$?",
          options: ["$\\text{F/m}$", "$\\text{F}\\cdot\\text{m}$", "$\\text{F}$", "$\\text{m}^{-1}$"],
          answer: 1,
          explain: "Since $c_g$ is in F/m and $\\alpha^2 = c_g / c_s$ must have units of $\\text{m}^{-2}$, $c_s$ must have units of $\\text{F}\\cdot\\text{m}$."
        }
      ]
    }
  ],

  warmUpQuizzes: [
    {
      id: "quiz1",
      title: "Quiz #1: Foundations Warm-Up",
      subtitle: "12 short, gentle questions across all 6 modules (~15 min). Designed to build intuition without brutal 4-hour algebra.",
      estimatedMinutes: 15,
      questions: [
        {
          modId: "m1",
          modLabel: "Module 1: Components & Breakers",
          type: "mcq",
          q: "Why does a dead-tank circuit breaker have a Current Transformer (CT) on both sides of the interrupter?",
          hint: "Think about how protection relays locate where a fault happened.",
          options: [
            "To double the current rating of the breaker",
            "To create overlapping protection zones so relays can tell internal faults from external faults",
            "To keep the $\\text{SF}_6$ gas warm in winter",
            "To act as a capacitive voltage divider"
          ],
          answer: 1,
          explain: "Having a CT on each side lets the protection system tell whether a fault occurred inside the breaker tank or outside on the line or busbar."
        },
        {
          modId: "m1",
          modLabel: "Module 1: Components & Grounding",
          type: "mcq",
          q: "During an earth fault at a substation, a person stands on the ground and touches a grounded transformer tank. What is the voltage across their body called?",
          hint: "Hand to feet vs. foot to foot.",
          options: [
            "Step voltage ($U_{SS}$)",
            "Touch voltage ($U_{ST}$)",
            "Ferranti voltage",
            "Transient recovery voltage (TRV)"
          ],
          answer: 1,
          explain: "Hand-to-feet potential difference is Touch Voltage ($U_{ST}$). Foot-to-foot is Step Voltage ($U_{SS}$)."
        },
        {
          modId: "m2",
          modLabel: "Module 2: Ampacity & Thermal",
          type: "mcq",
          q: "You have a $240\\text{ mm}^2$ aluminum cable buried in soil. If the soil dries out over a hot summer, what happens to its maximum allowed continuous current (ampacity)?",
          hint: "Dry soil is a worse heat conductor (higher thermal resistivity $\\rho_{\\text{soil}}$).",
          options: [
            "Ampacity increases because dry soil insulates better",
            "Ampacity stays the same because conductor area did not change",
            "Ampacity decreases because heat escapes more slowly through dry soil",
            "Ampacity doubles because moisture no longer adds losses"
          ],
          answer: 2,
          explain: "Dry soil has higher thermal resistivity (higher $T_{\\text{soil}}$). Since $I_{\\max} = \\sqrt{\\Delta T / (r(T_c + T_{\\text{soil}}))}$, higher $T_{\\text{soil}}$ forces a lower safe current."
        },
        {
          modId: "m2",
          modLabel: "Module 2: Ampacity & Thermal",
          type: "numeric",
          q: "A buried cable has total thermal resistance $T_c + T_{\\text{soil}} = 2.0\\text{ Km/W}$. Ambient soil temperature is $20\\,^\\circ\\text{C}$ and max allowed conductor temperature is $90\\,^\\circ\\text{C}$. What is the maximum allowed heat loss $P$ [W/m]?",
          hint: "Use Thermal Ohm's Law: $\\Delta T = (T_c + T_{\\text{soil}})\\,P$.",
          answer: 35,
          tolerance: 0.5,
          unit: "W/m",
          explain: "$\\Delta T = 90 - 20 = 70\\text{ K}$. By Thermal Ohm's Law, $P = \\Delta T / R_{\\text{th}} = 70 / 2.0 = 35\\text{ W/m}$."
        },
        {
          modId: "m3",
          modLabel: "Module 3: Impedance & Faults",
          type: "mcq",
          q: "Why do 400 kV overhead lines split each phase into a duplex or triplex bundle instead of one thick solid wire?",
          hint: "Think about what happens to the equivalent radius $r_{eq}$ and the electric field at the wire surface.",
          options: [
            "To increase the series inductance and limit fault currents",
            "To make the equivalent radius $r_{eq}$ larger, which lowers series inductance and reduces corona",
            "To eliminate the need for shield wires",
            "To increase the DC resistance so the line heats up faster"
          ],
          answer: 1,
          explain: "Bundling increases $r_{eq}$ dramatically without adding extra metal, which lowers line reactance $X$ and cuts down corona discharge."
        },
        {
          modId: "m3",
          modLabel: "Module 3: Impedance & Faults",
          type: "numeric",
          q: "A $110\\text{ kV}$ line (line-to-line voltage) has a self impedance magnitude $|Z_{ii}| = 25\\,\\Omega$ to a fault location. What is the Line-to-Ground (L-G) fault current in kA? (Round to 2 decimals)",
          hint: "Remember to convert 110 kV line-to-line into phase-to-ground voltage first: $U_{\\text{ph}} = 110 / \\sqrt{3}\\text{ kV}$.",
          answer: 2.54,
          tolerance: 0.08,
          unit: "kA",
          explain: "$U_{\\text{ph}} = 110 / \\sqrt{3} = 63.51\\text{ kV}$. Then $I_{LG} = U_{\\text{ph}} / |Z_{ii}| = 63.51 / 25 = 2.54\\text{ kA}$."
        },
        {
          modId: "m4",
          modLabel: "Module 4: Travelling Waves",
          type: "mcq",
          q: "A $200\\text{ kV}$ lightning wave travels along an overhead line ($Z_1 = 400\\,\\Omega$) and hits a grounded short circuit ($Z_2 = 0\\,\\Omega$). What is the reflection coefficient $\\beta_{12}$?",
          hint: "Use $\\beta_{12} = \\frac{Z_2 - Z_1}{Z_1 + Z_2}$.",
          options: [
            "$+1$ (voltage doubles)",
            "$0$ (no reflection)",
            "$-1$ (reflected wave is $-200\\text{ kV}$, cancelling total voltage to 0)",
            "$+0.5$"
          ],
          answer: 2,
          explain: "$\\beta_{12} = (0 - 400) / (400 + 0) = -1$. The reflected wave inverts to $-200\\text{ kV}$ so the total voltage at the short circuit stays $0\\text{ kV}$."
        },
        {
          modId: "m4",
          modLabel: "Module 4: Travelling Waves",
          type: "numeric",
          q: "A lightning strike injects a $10\\text{ kA}$ step current into the middle of an overhead line with wave impedance $Z_0 = 400\\,\\Omega$. The current splits equally left and right ($5\\text{ kA}$ each way). What is the voltage wave amplitude $u_0$ [kV] travelling down each side?",
          hint: "Each direction sees $Z_0$ and carries half the lightning current: $u_0 = Z_0 (I_0 / 2)$.",
          answer: 2000,
          tolerance: 20,
          unit: "kV",
          explain: "Half of 10 kA is 5 kA travelling each way, so $u_0 = 400\\,\\Omega \\times 5\\text{ kA} = 2000\\text{ kV}$ (2 MV)."
        },
        {
          modId: "m5",
          modLabel: "Module 5: Ferranti & Risk",
          type: "mcq",
          q: "What causes the Ferranti effect (higher voltage at the open far end than at the source) on a long unloaded cable?",
          hint: "A long cable looks like a big capacitor fed through its own series inductance.",
          options: [
            "Resistive heating of the conductor",
            "Capacitive charging current flowing through the cable's series inductance",
            "Lightning strikes hitting the open end",
            "Stray capacitance between the cable and nearby transformers"
          ],
          answer: 1,
          explain: "A leading capacitive charging current flowing through series inductance creates a voltage rise: $U_B = U_A / \\cos(\\beta d) > U_A$."
        },
        {
          modId: "m5",
          modLabel: "Module 5: Ferranti & Risk",
          type: "numeric",
          q: "An overvoltage density $f(U)$ is constant at $0.002\\text{ kV}^{-1}$ between $300\\text{ kV}$ and $400\\text{ kV}$, and a bushing always flashes over above $350\\text{ kV}$ ($P(U)=1$ for $U>350$, $0$ otherwise). What is the flashover risk $R$ in percent (e.g., enter 10 for 10%)?",
          hint: "Risk $R = \\int_{350}^{400} f(U)\\cdot 1\\,dU = \\text{width} \\times \\text{height}$. Multiply by 100 for percent.",
          answer: 10,
          tolerance: 0.5,
          unit: "%",
          explain: "The overlap from 350 kV to 400 kV has width 50 kV and height $0.002\\text{ kV}^{-1}$. Area $= 50 \\times 0.002 = 0.10 = 10\\%$."
        },
        {
          modId: "m6",
          modLabel: "Module 6: Capacitive Transients",
          type: "mcq",
          q: "When a very fast lightning impulse hits a transformer winding, why do we ignore the winding's inductance and model it as a ladder of capacitors?",
          hint: "Think about inductive reactance $X_L = \\omega L$ vs. capacitive reactance $X_C = \\frac{1}{\\omega C}$ at very high frequency.",
          options: [
            "Because transformer windings have zero inductance",
            "Because at very high frequencies, inductance blocks current (acts open) while capacitance conducts easily",
            "Because transformer oil is a metal conductor",
            "Because the neutral is always ungrounded"
          ],
          answer: 1,
          explain: "Fast transients contain very high frequencies, so $X_L = \\omega L$ becomes huge (open circuit) while $X_C = 1/(\\omega C)$ becomes small. Initial voltage sharing is purely capacitive."
        },
        {
          modId: "m6",
          modLabel: "Module 6: Capacitive Transients",
          type: "numeric",
          q: "In a stacked MOV surge arrester, total stray capacitance to the tank is $C_g = 9\\text{ pF}$ and total series capacitance is $C_s = 1\\text{ pF}$. What is the non-uniformity parameter $\\alpha L$?",
          hint: "Use the dimensionless formula $\\alpha L = \\sqrt{C_g / C_s}$.",
          answer: 3,
          tolerance: 0.05,
          unit: "",
          explain: "$\\alpha L = \\sqrt{C_g / C_s} = \\sqrt{9 / 1} = 3.0$. Since 3 is well above 1, the top discs take much more voltage than the bottom discs."
        }
      ]
    },
    {
      id: "quiz2",
      title: "Quiz #2: Problem 1 Picture ID",
      subtitle: "All 15 real component photos, cutaways, and diagrams from past KTH exams (2020 to 2026). Click any picture to zoom in, pick the right component, and read the exact exam grading key (Name + Design Aspect).",
      estimatedMinutes: 15,
      questions: [
        {
          modId: "m1",
          modLabel: "Exam 2023 (Photo A)",
          type: "mcq",
          img: "assets/comp_surge_arrester.png",
          imgAlt: "Exam 2023 Photo A: Cutaway showing green stacked discs inside a ribbed porcelain housing",
          q: "Identify this component shown in cutaway view (notice the stack of green ceramic discs #9 inside a ribbed porcelain housing).",
          hint: "Those stacked green discs are Zinc Oxide (ZnO) non-linear resistor blocks.",
          options: [
            "Capacitive Voltage Transformer (CVT)",
            "Metal Oxide Surge Arrester (ZnO MOV)",
            "Oil-insulated Current Transformer (CT)",
            "Condenser Bushing"
          ],
          answer: 1,
          explain: "Purpose (0.5p): Surge arrester, used to clamp lightning and switching overvoltages to a safe protection level. Design aspect (0.5p): Built from stacked ZnO Metal Oxide Varistor (MOV) discs with highly non-linear $V$-$I$ behavior (insulating at normal voltage, conducting heavily above protection level) inside a weather-shed porcelain/polymer housing with pressure-relief vents."
        },
        {
          modId: "m1",
          modLabel: "Exam 2023 (Photo C) & 2024 Apr (d)",
          type: "mcq",
          img: "assets/comp_cvt.png",
          imgAlt: "Exam 2023/2024 Cutaway showing tall capacitor stack column above a small inductive transformer base",
          q: "Identify this substation measurement component (tall porcelain column containing stacked capacitors #2 sitting on top of a small iron-core transformer #7 at the base).",
          hint: "It steps transmission voltage down in two stages: capacitive division first, then an inductive transformer at the bottom.",
          options: [
            "Capacitive Voltage Transformer (CVT)",
            "Freestanding Current Transformer (CT)",
            "Dead-tank Circuit Breaker",
            "On-Load Tap Changer (OLTC)"
          ],
          answer: 0,
          explain: "Purpose (0.5p): Capacitive Voltage Transformer (CVT), used to measure transmission voltage for metering and protection relays. Design aspect (0.5p): A tall stack of series capacitors divides high voltage (e.g., 420 kV) down to an intermediate level (~12 kV), followed by a compact inductive voltage transformer in the base tank down to 110 V or 220 V."
        },
        {
          modId: "m1",
          modLabel: "Exam 2023 (Photo D)",
          type: "mcq",
          img: "assets/comp_ct_post.png",
          imgAlt: "Exam 2023 Photo D: U-shaped primary conductor looping down through toroidal secondary cores at the base",
          q: "Identify this cutaway component (notice the heavy U-shaped primary conductor looping down from the top terminals through toroidal cores at the bottom).",
          hint: "Line current enters at the top left, loops down through magnetic cores wrapped in oil-impregnated paper, and exits top right.",
          options: [
            "Surge Arrester",
            "Condenser Bushing",
            "Freestanding Oil-Insulated Current Transformer (CT)",
            "Shunt Reactor"
          ],
          answer: 2,
          explain: "Purpose (0.5p): Current Transformer (CT), used to step down high line currents to standardized values (1 A or 5 A) for metering and protection relays. Design aspect (0.5p): The U-shaped primary conductor is wrapped in graded oil-paper insulation to withstand full line-to-ground voltage while passing through grounded toroidal iron cores at the base."
        },
        {
          modId: "m1",
          modLabel: "Exam 2024 Apr (Photo a)",
          type: "mcq",
          img: "assets/comp_stockbridge.png",
          imgAlt: "Exam 2024 Apr Photo a: Dumbbell-shaped weights clamped onto overhead conductors near an insulator string",
          q: "What is the small dumbbell-shaped component circled in 'a' mounted on the overhead line conductors?",
          hint: "Wind blowing across a tensioned overhead line makes it vibrate like a guitar string.",
          options: [
            "Arcing horn",
            "Stockbridge (vibration) damper",
            "Grading capacitor",
            "Wave trap"
          ],
          answer: 1,
          explain: "Purpose (0.5p): Stockbridge damper (vibration damper), which damps wind-induced aeolian vibrations on overhead conductors. Design aspect (0.5p): Two masses suspended on a flexible steel messenger cable absorb vibrational energy and prevent mechanical fatigue breakage of the conductor strands right at the rigid suspension clamp."
        },
        {
          modId: "m1",
          modLabel: "Exam 2024 Apr (Photo b)",
          type: "mcq",
          img: "assets/comp_arcing_horn.png",
          imgAlt: "Exam 2024 Apr Photo b: Metal electrodes curving around the energized end of an overhead insulator string",
          q: "What is the metallic fitting circled in 'b' mounted at the end of the overhead insulator string?",
          hint: "If lightning causes a flashover across the insulator string, you want the hot arc to burn in open air rather than along the glass/porcelain sheds.",
          options: [
            "Stockbridge damper",
            "Corona ring / bundle spacer",
            "Arcing horn",
            "Pre-insertion resistor"
          ],
          answer: 2,
          explain: "Purpose (0.5p): Arcing horn, which guides a flashover arc away from the insulator surface so heat does not crack or degrade the glass/porcelain sheds. Design aspect (0.5p): The defined metal-to-metal air gap also reduces the statistical scatter (standard deviation) of the flashover voltage."
        },
        {
          modId: "m1",
          modLabel: "Exam 2024 Apr (Photo c)",
          type: "mcq",
          img: "assets/comp_cable_semicons.png",
          imgAlt: "Exam 2024 Apr Photo c: Arrows pointing to the black layers immediately inside and outside the white XLPE insulation",
          q: "In this XLPE power cable cutaway, what are the two black layers marked by arrows 'c' (directly around the aluminum conductor and directly outside the white XLPE insulation)?",
          hint: "They sit between the metal conductor/screen and the insulating XLPE plastic to smooth out the electric field.",
          options: [
            "Water-blocking swelling tapes",
            "Inner and outer semicons (conductor and insulation shields)",
            "Copper wire screen and outer PE jacket",
            "Thermal insulation sleeves"
          ],
          answer: 1,
          explain: "Purpose (0.5p): Inner and outer semicons (conductor and insulation shields), forming smooth equipotential surfaces at conductor and ground potential to eliminate local electric field spikes. Design aspect (0.5p): Extruded carbon-black-filled polymer gives sufficient conductivity while bonding tightly to XLPE so zero air voids form at the interface."
        },
        {
          modId: "m1",
          modLabel: "Exam 2024 Apr (Photo e)",
          type: "mcq",
          img: "assets/comp_trafo_bushing.png",
          imgAlt: "Exam 2024 Apr Photo e: Long white angled cylindrical feed-through with rounded corona dome emerging from a power transformer tank",
          q: "Identify the component circled in 'e' emerging at an angle from this high-voltage power transformer tank.",
          hint: "It brings the live high-voltage winding lead safely out through the grounded steel tank wall.",
          options: [
            "Conservator expansion tank",
            "Transformer condenser bushing",
            "Cooling radiator header",
            "Buchholz gas relay"
          ],
          answer: 1,
          explain: "Purpose (0.5p): Transformer bushing, providing an insulated feed-through for the high-voltage conductor through the grounded transformer tank. Design aspect (0.5p): Built as a condenser bushing with concentric metallic foil cylinders inside oil-impregnated paper or resin to grade the radial and axial electric field (plus a smooth top toroid/dome to prevent corona)."
        },
        {
          modId: "m1",
          modLabel: "Exam 2020, 2022 & 2025",
          type: "mcq",
          img: "assets/dead_tank_breaker.png",
          imgAlt: "Dead-tank circuit breaker with horizontal grounded tank, angled V-shaped bushings (X), and CT turrets at the base",
          q: "What type of circuit breaker is shown here, and what is the component marked (X)?",
          hint: "Notice the horizontal metal tank resting close to the ground on a low steel frame, with two angled porcelain sleeves forming a V.",
          options: [
            "Live-tank breaker; (X) is a grading capacitor",
            "Dead-tank breaker; (X) is a condenser bushing (with CTs housed in the collar right below it)",
            "Air-blast breaker; (X) is a pre-insertion resistor",
            "Oil-minimum breaker; (X) is a surge arrester"
          ],
          answer: 1,
          explain: "Purpose (0.5p): Dead-tank circuit breaker (grounded metal tank enclosing the interrupter; low center of gravity is ideal for seismic zones). (X) is a condenser bushing carrying the live conductor into the grounded tank. Design aspect (0.5p): Allows bushing Current Transformers (CTs) to be integrated on both sides of the interrupter for overlapping protection zones."
        },
        {
          modId: "m1",
          modLabel: "Exam 2020, 2022 & 2025",
          type: "mcq",
          img: "assets/live_tank_breaker.png",
          imgAlt: "Live-tank circuit breaker with 4 horizontal interrupter chambers in series mounted on tall vertical porcelain insulators",
          q: "Identify this circuit breaker design and estimate its system voltage class from the number of breaking chambers.",
          hint: "Count the horizontal black interrupter chambers in series across the top (double-T shape).",
          options: [
            "Dead-tank breaker for 132 kV",
            "Live-tank breaker with 2 chambers for 400 kV",
            "Live-tank breaker with 4 chambers in series for Ultra High Voltage (800 to 1100 kV)",
            "Vacuum breaker for 12 kV distribution"
          ],
          answer: 2,
          explain: "Purpose (0.5p): Live-tank circuit breaker with 4 breaking chambers in series, used at Ultra High Voltage ($800\\text{ to }1100\\text{ kV}$). Design aspect (0.5p): Dielectric recovery does not scale linearly with gap length, so splitting the TRV across 4 shorter series gaps (with parallel grading capacitors for equal sharing) makes arc interruption feasible."
        },
        {
          modId: "m1",
          modLabel: "Exam 2025 (Problem 1d)",
          type: "mcq",
          img: "assets/comp_drv_trv.png",
          imgAlt: "Graph showing Curve 1 rising smoothly and Curves 2 (a, b, c) oscillating upward and crossing Curve 1 at black dots",
          q: "In this classic circuit breaker graph from Prof. Edin's slides, what do Curve 1, Curves 2 (a, b, c), and the black crossing dots represent?",
          hint: "One curve is the breaker's recovering insulation strength, and the other curves are the voltage stresses applied by the grid.",
          options: [
            "Curve 1 = Fault current, Curves 2 = Arc resistance, Dots = Normal interruption",
            "Curve 1 = Dielectric Recovery Voltage (DRV), Curves 2 = Transient Recovery Voltages (TRV), Dots = Restrike/reignition points where TRV exceeds DRV",
            "Curve 1 = Ferranti voltage, Curves 2 = Shunt reactor current, Dots = Resonance",
            "Curve 1 = Flashover probability P(U), Curves 2 = Overvoltage PDF f(U), Dots = BIL"
          ],
          answer: 1,
          explain: "Curve 1 is the Dielectric Recovery Voltage (DRV): how fast the gap regains insulating strength after current zero. Curves 2 (a, b, c) are different grid Transient Recovery Voltages (TRV). At the dots, $\\text{TRV} > \\text{DRV}$, causing a restrike/reignition that can destroy the breaker."
        },
        {
          modId: "m1",
          modLabel: "Exam 2024 Jan (Problem 1)",
          type: "mcq",
          img: "assets/comp_epr_diagram.png",
          imgAlt: "Earth Potential Rise diagram showing U_E, U_ST at a and b, grading rings S1-S3, U_SS at c, and U_TSTE at d",
          q: "In this Earth Potential Rise (EPR) diagram, why is the touch voltage $U_{ST}$ at point 'a' much smaller than at point 'b'?",
          hint: "Look directly below the ground surface at point 'a': notice the conductors labeled $S_1, S_2, S_3$.",
          options: [
            "The person at point 'a' is wearing rubber boots",
            "Buried potential grading conductors ($S_1$ to $S_3$) connected to the tank lift the local ground potential, flattening the gradient between hand and feet",
            "Point 'a' is connected to an outgoing ungrounded cable shield",
            "The fault current only flows on the left side of the transformer"
          ],
          answer: 1,
          explain: "$S_1$ to $S_3$ are buried potential grading rings tied to the grounding grid/tank. They raise the soil surface potential beneath the person's feet closer to the tank potential, shrinking $U_{ST}$. Meanwhile, 'c' shows Step Voltage ($U_{SS}$) and 'd' shows Transferred Potential ($U_{TSTE}$) carried outside by a bonded cable shield."
        },
        {
          modId: "m1",
          modLabel: "Exam 2026 (Transformer Item 2)",
          type: "mcq",
          img: "assets/comp_transformer_2026.png",
          imgAlt: "Power transformer exterior and interior with numbered arrows 1 to 5",
          q: "Look at arrow #2 pointing to the yellow cylindrical assembly with tap leads connected to the windings inside the transformer. What is component #2?",
          hint: "Notice all the yellow tap wires coming out from different turns along the cylindrical windings into this switching column.",
          options: [
            "Buchholz gas relay",
            "On-Load Tap Changer (OLTC)",
            "Conservator oil tank",
            "Current Transformer (CT)"
          ],
          answer: 1,
          explain: "Purpose (0.5p): On-Load Tap Changer (OLTC), which adjusts the transformer's turns ratio under load to regulate output voltage. Design aspect (0.5p): Combines a tap selector and a fast diverter switch with transition resistors (or vacuum interrupters) housed in its own oil compartment so switching arcs do not contaminate the main tank oil."
        },
        {
          modId: "m1",
          modLabel: "Exam 2026 (Transformer Item 3)",
          type: "mcq",
          img: "assets/comp_transformer_2026.png",
          imgAlt: "Power transformer exterior and interior with numbered arrows 1 to 5",
          q: "Look at arrow #3 on the left side of the outdoor transformer tank. What is component #3?",
          hint: "The exam states: 'In 3) it points on one device in a subsystem of the transformer.' Look at the finned vertical panels hanging off the tank.",
          options: [
            "Cooling radiator bank (part of the oil cooling system)",
            "Condenser bushing",
            "Surge arrester",
            "Laminated magnetic core"
          ],
          answer: 0,
          explain: "Purpose (0.5p): Cooling radiator bank (part of the transformer cooling subsystem), which dissipates heat from copper and core losses to the ambient air. Design aspect (0.5p): Thin vertical oil-filled fins maximize surface area for natural oil thermosiphon circulation and air convection (ONAN), often assisted by cooling fans (ONAF) or oil pumps."
        },
        {
          modId: "m1",
          modLabel: "Exam 2026 (Transformer Item 5)",
          type: "mcq",
          img: "assets/comp_transformer_2026.png",
          imgAlt: "Power transformer exterior and interior with numbered arrows 1 to 5",
          q: "Look at arrow #5 inside the transformer. The exam specifies: 'In 5) it is what is behind the steel reinforcement that is intended.' What sits directly behind that horizontal steel yoke clamp?",
          hint: "It connects the three vertical winding legs magnetically at the top and bottom.",
          options: [
            "The On-Load Tap Changer",
            "The laminated silicon-steel magnetic core (top yoke)",
            "The pressboard insulation discs",
            "The oil conservator"
          ],
          answer: 1,
          explain: "Purpose (0.5p): Transformer magnetic core (specifically the upper yoke behind the clamping beam), which provides a low-reluctance path for magnetic flux linking the windings. Design aspect (0.5p): Built from stacked, thinly insulated laminations of grain-oriented silicon steel to minimize eddy-current and hysteresis losses. (Bonus: in the same figure, #1 = HV Bushing and #4 = Surge Arrester!)"
        },
        {
          modId: "m1",
          modLabel: "Exam 2023 (Single-Line Layout)",
          type: "mcq",
          img: "assets/comp_substation_layout.png",
          imgAlt: "Substation single-line diagram with numbered symbols 1, 2, 3, 4, and 5",
          q: "In this substation single-line diagram from Exam 2023, which pairing of numbers (1 to 5) to equipment is completely correct?",
          hint: "Check #2 (switch with an X = breaker), #1 (circle around line = CT), #3 (grounded box with opposing triangles = surge arrester), #4 (two overlapping circles on bus = VT/CVT), #5 (Y-Delta = transformer).",
          options: [
            "1 = Surge Arrester, 2 = Disconnector, 3 = CT, 4 = Breaker, 5 = Transformer",
            "1 = Current Transformer (CT), 2 = Circuit Breaker, 3 = Surge Arrester, 4 = Voltage Transformer (CVT), 5 = Power Transformer (Bushing)",
            "1 = Circuit Breaker, 2 = CT, 3 = Wave Trap, 4 = Surge Arrester, 5 = Generator",
            "1 = CVT, 2 = Circuit Breaker, 3 = Grounding Switch, 4 = CT, 5 = Shunt Reactor"
          ],
          answer: 1,
          explain: "Exact Exam 2023 key: 1 = Current Transformer (CT, circle on the line), 2 = Circuit Breaker (switch with X), 3 = Surge Arrester (grounded block with opposing arrows/triangles), 4 = Capacitive Voltage Transformer (CVT, two coupled circles), 5 = Power Transformer (Y-Delta symbol, paired with the bushing)."
        }
      ]
    }
  ]
};
