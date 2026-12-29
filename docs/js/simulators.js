window.STUDY_SIMS = (function () {
  const MU0 = 4 * Math.PI * 1e-7;
  const EPS0 = 8.854187817e-12;
  const C0 = 2.99792458e8;

  function fmt(num, digits = 2) {
    if (!Number.isFinite(num)) return "—";
    if (Math.abs(num) >= 1e4 || (Math.abs(num) > 0 && Math.abs(num) < 1e-3)) {
      return num.toExponential(digits);
    }
    return num.toFixed(digits);
  }

  /* =========================================================
     MODULE 1: DRV vs TRV Simulator + Component Flashcards
     ========================================================= */
  function mountM1Lab(container) {
    const cards = window.STUDY_DATA.flashcards;
    const cats = ["All", ...Array.from(new Set(cards.map((c) => c.cat)))];

    container.innerHTML = `
      <div class="card">
        <h2>Interactive Lab 1A: Circuit Breaker DRV vs. TRV Restrike Simulator</h2>
        <p class="muted">Adjust the breaker's SF6 dielectric recovery speed (DRV) and the grid's Transient Recovery Voltage (TRV). Watch whether the TRV curve crosses above DRV after current zero.</p>
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-row">
              <label>Breaker SF6 Recovery Rate (DRV slope) <span id="m1-drv-val">1.8 kV/us</span></label>
              <input type="range" id="m1-drv" min="0.5" max="4.0" step="0.1" value="1.8" />
            </div>
            <div class="control-row">
              <label>TRV Peak Amplitude <span id="m1-trv-amp-val">420 kV</span></label>
              <input type="range" id="m1-trv-amp" min="150" max="800" step="10" value="420" />
            </div>
            <div class="control-row">
              <label>TRV Oscillation Frequency <span id="m1-trv-freq-val">3.0 kHz</span></label>
              <input type="range" id="m1-trv-freq" min="0.5" max="10.0" step="0.5" value="3.0" />
            </div>
            <div class="control-row">
              <label>Grid Damping Factor <span id="m1-damp-val">0.15</span></label>
              <input type="range" id="m1-damp" min="0.02" max="0.50" step="0.02" value="0.15" />
            </div>
          </div>
          <div>
            <div class="kpi-grid" id="m1-kpis"></div>
            <div class="svg-stage" id="m1-svg"></div>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>Interactive Lab 1B: Substation &amp; Component Flashcard Deck</h2>
        <p class="muted">Click the card to reveal the exact exam-ready purpose and physical design aspect. Covers all Problem 1 items from 2020 to 2026.</p>
        <div class="preset-row" id="fc-cats">
          ${cats.map((c, idx) => `<button class="preset-chip ${idx === 0 ? "active" : ""}" data-cat="${c}">${c}</button>`).join("")}
        </div>
        <div class="flashcard-wrap">
          <div class="flashcard" id="fc-card">
            <span class="flashcard-badge" id="fc-badge"></span>
            <div class="flashcard-q" id="fc-q"></div>
            <div class="flashcard-a hidden" id="fc-a"></div>
            <div class="muted" id="fc-hint" style="font-size:12px;">Click card to show answer</div>
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
            <button class="btn-light" id="fc-prev">&larr; Previous</button>
            <span class="muted" id="fc-counter"></span>
            <button class="btn-light" id="fc-next">Next &rarr;</button>
          </div>
        </div>
      </div>
    `;

    // DRV vs TRV logic
    const drvEl = container.querySelector("#m1-drv");
    const ampEl = container.querySelector("#m1-trv-amp");
    const freqEl = container.querySelector("#m1-trv-freq");
    const dampEl = container.querySelector("#m1-damp");

    function updateBreaker() {
      const drvSlope = parseFloat(drvEl.value); // kV/us
      const trvAmp = parseFloat(ampEl.value);   // kV
      const trvFreq = parseFloat(freqEl.value); // kHz -> cycles per ms
      const damp = parseFloat(dampEl.value);

      container.querySelector("#m1-drv-val").textContent = `${drvSlope.toFixed(1)} kV/us`;
      container.querySelector("#m1-trv-amp-val").textContent = `${trvAmp} kV`;
      container.querySelector("#m1-trv-freq-val").textContent = `${trvFreq.toFixed(1)} kHz`;
      container.querySelector("#m1-damp-val").textContent = damp.toFixed(2);

      const tMax = 400; // us
      const N = 240;
      const w = 620, h = 270, padL = 54, padR = 20, padT = 20, padB = 38;
      const maxU = Math.max(850, trvAmp * 1.35);

      const drvPts = [];
      const trvPts = [];
      let firstCrossing = null;
      let maxTrv = 0;

      for (let i = 0; i <= N; i++) {
        const t = (i / N) * tMax; // us
        // DRV saturates smoothly toward full gap withstand (~800 kV)
        const uDrv = 780 * (1 - Math.exp(-(drvSlope * t) / 780));
        // TRV: 1 - cos(omega t) damped oscillation
        const omega = 2 * Math.PI * (trvFreq / 1000); // rad/us
        const uTrv = (trvAmp / 1.8) * (1 - Math.exp(-damp * omega * t) * Math.cos(omega * t));
        if (uTrv > maxTrv) maxTrv = uTrv;
        if (!firstCrossing && i > 2 && uTrv > uDrv) {
          firstCrossing = { t, u: uTrv };
        }
        const x = padL + (t / tMax) * (w - padL - padR);
        const yDrv = padT + (1 - Math.min(uDrv, maxU) / maxU) * (h - padT - padB);
        const yTrv = padT + (1 - Math.min(uTrv, maxU) / maxU) * (h - padT - padB);
        drvPts.push(`${x.toFixed(1)},${yDrv.toFixed(1)}`);
        trvPts.push(`${x.toFixed(1)},${yTrv.toFixed(1)}`);
      }

      const statusText = firstCrossing ? "RESTRIKE!" : "SAFE INTERRUPTION";
      const statusColor = firstCrossing ? "#b91c1c" : "#15803d";

      container.querySelector("#m1-kpis").innerHTML = `
        <div class="kpi">
          <div class="kpi-label">Interruption Outcome</div>
          <div class="kpi-value" style="color:${statusColor};">${statusText}</div>
          <div class="kpi-sub">${firstCrossing ? `Crosses at t = ${firstCrossing.t.toFixed(0)} us` : "DRV stays above TRV"}</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Peak TRV Stress</div>
          <div class="kpi-value">${maxTrv.toFixed(0)} kV</div>
          <div class="kpi-sub">Across opening contacts</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Initial RRRV</div>
          <div class="kpi-value">${((trvAmp / 1.8) * 2 * Math.PI * (trvFreq / 1000) * 0.5).toFixed(2)} kV/us</div>
          <div class="kpi-sub">Rate of rise of recovery voltage</div>
        </div>
      `;

      let crossMarker = "";
      if (firstCrossing) {
        const cx = padL + (firstCrossing.t / tMax) * (w - padL - padR);
        const cy = padT + (1 - Math.min(firstCrossing.u, maxU) / maxU) * (h - padT - padB);
        crossMarker = `
          <circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="6" fill="#dc2626" stroke="#fff" stroke-width="2" />
          <text x="${Math.min(cx + 10, w - 125).toFixed(1)}" y="${Math.max(cy - 8, 30).toFixed(1)}" font-size="11" font-weight="700" fill="#b91c1c">Restrike (TRV &gt; DRV)</text>
        `;
      }

      container.querySelector("#m1-svg").innerHTML = `
        <svg viewBox="0 0 ${w} ${h}">
          <line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#94a3b8" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#94a3b8" />
          <polyline fill="none" stroke="#15803d" stroke-width="2.8" points="${drvPts.join(" ")}" />
          <polyline fill="none" stroke="#1d4ed8" stroke-width="2.5" points="${trvPts.join(" ")}" />
          ${crossMarker}
          <text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#475569">Time after current zero [us]</text>
          <text x="14" y="${h / 2}" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90 14 ${h / 2})">Voltage [kV]</text>
          <rect x="${w - 210}" y="12" width="190" height="44" rx="6" fill="#f8fafc" stroke="#dde3ee" />
          <line x1="${w - 198}" y1="27" x2="${w - 178}" y2="27" stroke="#15803d" stroke-width="3" />
          <text x="${w - 172}" y="31" font-size="11" fill="#0f172a">Curve 1: DRV (Withstand)</text>
          <line x1="${w - 198}" y1="44" x2="${w - 178}" y2="44" stroke="#1d4ed8" stroke-width="3" />
          <text x="${w - 172}" y="48" font-size="11" fill="#0f172a">Curve 2: TRV (Grid Stress)</text>
        </svg>
      `;
    }

    [drvEl, ampEl, freqEl, dampEl].forEach((el) => el.addEventListener("input", updateBreaker));
    updateBreaker();

    // Flashcards logic
    let activeCat = "All";
    let fcIndex = 0;
    let revealed = false;

    function getFiltered() {
      return activeCat === "All" ? cards : cards.filter((c) => c.cat === activeCat);
    }

    function renderCard() {
      const list = getFiltered();
      if (fcIndex >= list.length) fcIndex = 0;
      const item = list[fcIndex];
      container.querySelector("#fc-badge").textContent = item.cat;
      container.querySelector("#fc-q").textContent = item.q;
      const aEl = container.querySelector("#fc-a");
      aEl.textContent = item.a;
      aEl.classList.toggle("hidden", !revealed);
      container.querySelector("#fc-hint").textContent = revealed ? "Click card to hide answer" : "Click card to reveal answer";
      container.querySelector("#fc-counter").textContent = `Card ${fcIndex + 1} of ${list.length}`;
      if (window.renderStudyMath) window.renderStudyMath(container.querySelector("#fc-card"));
    }

    container.querySelector("#fc-card").addEventListener("click", () => {
      revealed = !revealed;
      renderCard();
    });
    container.querySelector("#fc-prev").addEventListener("click", () => {
      const len = getFiltered().length;
      fcIndex = (fcIndex - 1 + len) % len;
      revealed = false;
      renderCard();
    });
    container.querySelector("#fc-next").addEventListener("click", () => {
      const len = getFiltered().length;
      fcIndex = (fcIndex + 1) % len;
      revealed = false;
      renderCard();
    });
    container.querySelectorAll("#fc-cats .preset-chip").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCat = btn.dataset.cat;
        fcIndex = 0;
        revealed = false;
        container.querySelectorAll("#fc-cats .preset-chip").forEach((b) => (b.style.borderColor = ""));
        btn.style.borderColor = "#1d4ed8";
        renderCard();
      });
    });
    renderCard();
  }

  /* =========================================================
     MODULE 2: Cable & OHL Ampacity + Adiabatic Heating Lab
     ========================================================= */
  function mountM2Lab(container) {
    container.innerHTML = `
      <div class="card">
        <h2>Interactive Lab 2A: Buried Cable Ampacity &amp; Mutual Heating</h2>
        <div class="preset-row">
          <button class="preset-chip" id="m2-p-2025">Preset: Exam 2025 (240 mm² Al)</button>
          <button class="preset-chip" id="m2-p-2023">Preset: Exam 2023 (195 mm² Al, 3-ph)</button>
        </div>
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-row">
              <label>Conductor Area A <span id="m2-area-val">240 mm²</span></label>
              <input type="range" id="m2-area" min="95" max="1000" step="5" value="240" />
            </div>
            <div class="control-row">
              <label>Insulation Thickness <i>t</i><sub>ins</sub> <span id="m2-tins-val">10 mm</span></label>
              <input type="range" id="m2-tins" min="4" max="30" step="1" value="10" />
            </div>
            <div class="control-row">
              <label>Insulation &rho;<sub>th</sub> <span id="m2-rins-val">4.0 Km/W</span></label>
              <input type="range" id="m2-rins" min="2.0" max="6.0" step="0.1" value="4.0" />
            </div>
            <div class="control-row">
              <label>Burial Depth <i>H</i> <span id="m2-h-val">1.0 m</span></label>
              <input type="range" id="m2-h" min="0.5" max="2.5" step="0.1" value="1.0" />
            </div>
            <div class="control-row">
              <label>Soil &rho;<sub>soil</sub> <span id="m2-rsoil-val">2.0 Km/W</span></label>
              <input type="range" id="m2-rsoil" min="0.5" max="3.5" step="0.1" value="2.0" />
            </div>
            <div class="control-row">
              <label>Max Conductor Temp <i>T</i><sub>c</sub> <span id="m2-tc-val">75 °C</span></label>
              <input type="range" id="m2-tc" min="50" max="90" step="1" value="75" />
            </div>
            <div class="control-row">
              <label>Ambient Soil Temp <i>T</i><sub>a</sub> <span id="m2-ta-val">30 °C</span></label>
              <input type="range" id="m2-ta" min="5" max="40" step="1" value="30" />
            </div>
            <div class="control-row">
              <label>3-Phase Flat Spacing <i>d</i><sub>c-c</sub> (0 = single) <span id="m2-dcc-val">0.00 m</span></label>
              <input type="range" id="m2-dcc" min="0" max="1.0" step="0.05" value="0" />
            </div>
          </div>
          <div>
            <div class="kpi-grid" id="m2-cable-kpis"></div>
            <div class="svg-stage" id="m2-cable-svg"></div>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>Interactive Lab 2B: Adiabatic Short-Circuit Heating (Constant R vs. Exact R(T))</h2>
        <p class="muted">Compare how fast a conductor heats up during a short circuit when we ignore temperature dependence of resistance vs. when we include R(T) = R_20(1 + alpha(T - 20)).</p>
        <div class="preset-row">
          <button class="preset-chip" id="m2-ad-2024">Preset: Exam 2024 Apr (400 mm² Al, 2 kA)</button>
          <button class="preset-chip" id="m2-ad-2023">Preset: Exam 2023 (195 mm² Al, 1 s fault)</button>
        </div>
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-row">
              <label>Material</label>
              <select id="m2-mat">
                <option value="al">Aluminum (rho=2.8e-8, c=897, d=2700)</option>
                <option value="cu">Copper (rho=1.7e-8, c=390, d=8960)</option>
              </select>
            </div>
            <div class="control-row">
              <label>Conductor Area A <span id="m2-ad-a-val">400 mm²</span></label>
              <input type="range" id="m2-ad-a" min="95" max="1000" step="5" value="400" />
            </div>
            <div class="control-row">
              <label>Fault Current I_sc <span id="m2-ad-i-val">20 kA</span></label>
              <input type="range" id="m2-ad-i" min="2" max="60" step="1" value="20" />
            </div>
            <div class="control-row">
              <label>Initial Temp T_i <span id="m2-ad-ti-val">60 °C</span></label>
              <input type="range" id="m2-ad-ti" min="20" max="90" step="5" value="60" />
            </div>
            <div class="control-row">
              <label>Max Allowed Temp T_max <span id="m2-ad-tm-val">250 °C</span></label>
              <input type="range" id="m2-ad-tm" min="150" max="300" step="10" value="250" />
            </div>
          </div>
          <div>
            <div class="kpi-grid" id="m2-ad-kpis"></div>
            <div class="svg-stage" id="m2-ad-svg"></div>
          </div>
        </div>
      </div>
    `;

    // Cable steady state
    const els = ["area", "tins", "rins", "h", "rsoil", "tc", "ta", "dcc"].reduce((acc, k) => {
      acc[k] = container.querySelector(`#m2-${k}`);
      return acc;
    }, {});

    function updateCable() {
      const A_mm2 = parseFloat(els.area.value);
      const t_ins = parseFloat(els.tins.value);
      const rho_ins = parseFloat(els.rins.value);
      const H = parseFloat(els.h.value);
      const rho_soil = parseFloat(els.rsoil.value);
      const Tc = parseFloat(els.tc.value);
      const Ta = parseFloat(els.ta.value);
      const dcc = parseFloat(els.dcc.value);

      container.querySelector("#m2-area-val").textContent = `${A_mm2} mm²`;
      container.querySelector("#m2-tins-val").textContent = `${t_ins} mm`;
      container.querySelector("#m2-rins-val").textContent = `${rho_ins.toFixed(1)} Km/W`;
      container.querySelector("#m2-h-val").textContent = `${H.toFixed(1)} m`;
      container.querySelector("#m2-rsoil-val").textContent = `${rho_soil.toFixed(1)} Km/W`;
      container.querySelector("#m2-tc-val").textContent = `${Tc} °C`;
      container.querySelector("#m2-ta-val").textContent = `${Ta} °C`;
      container.querySelector("#m2-dcc-val").textContent = dcc === 0 ? "Single cable" : `${dcc.toFixed(2)} m`;

      const dc_mm = 2 * Math.sqrt(A_mm2 / Math.PI);
      const D_mm = dc_mm + 2 * t_ins;
      const D_m = D_mm / 1000;
      const T_c = (rho_ins / (2 * Math.PI)) * Math.log(D_mm / dc_mm);
      const T_soil_single = (rho_soil / (2 * Math.PI)) * Math.log((4 * H) / D_m);
      const mutualAdd = dcc > 0 ? (rho_soil / (2 * Math.PI)) * Math.log(1 + Math.pow((2 * H) / dcc, 2)) : 0;
      const T_soil = T_soil_single + mutualAdd;

      const r20 = 0.28e-7 / (A_mm2 * 1e-6);
      const rTc = r20 * (1 + 0.00403 * (Tc - 20));
      const dT = Math.max(1, Tc - Ta);
      const Imax = Math.sqrt(dT / (rTc * (T_c + T_soil)));
      const P_loss = Imax * Imax * rTc;
      const T_jacket = Tc - P_loss * T_c;

      container.querySelector("#m2-cable-kpis").innerHTML = `
        <div class="kpi">
          <div class="kpi-label">Max Continuous Current</div>
          <div class="kpi-value" style="color:#1d4ed8;">${Imax.toFixed(1)} A</div>
          <div class="kpi-sub">P_loss = ${P_loss.toFixed(1)} W/m</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Insulation T_c</div>
          <div class="kpi-value">${T_c.toFixed(3)} Km/W</div>
          <div class="kpi-sub">d_c=${dc_mm.toFixed(1)}mm, D=${D_mm.toFixed(1)}mm</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Soil T_soil</div>
          <div class="kpi-value">${T_soil.toFixed(3)} Km/W</div>
          <div class="kpi-sub">${dcc > 0 ? `Includes +${mutualAdd.toFixed(2)} mutual` : "Single cable"}</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">r(${Tc}°C)</div>
          <div class="kpi-value">${(rTc * 1e4).toFixed(3)}e-4</div>
          <div class="kpi-sub">Ohm/m</div>
        </div>
      `;

      // Thermal circuit SVG
      container.querySelector("#m2-cable-svg").innerHTML = `
        <svg viewBox="0 0 600 135">
          <rect x="20" y="34" width="110" height="58" rx="10" fill="#fee2e2" stroke="#dc2626" stroke-width="2" />
          <text x="75" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#7f1d1d">Conductor</text>
          <text x="75" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#b91c1c">${Tc.toFixed(0)} °C</text>

          <line x1="130" y1="63" x2="175" y2="63" stroke="#475569" stroke-width="2" />
          <rect x="175" y="45" width="95" height="36" rx="5" fill="#fef3c7" stroke="#b45309" stroke-width="2" />
          <text x="222" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">T_c = ${T_c.toFixed(2)}</text>

          <line x1="270" y1="63" x2="310" y2="63" stroke="#475569" stroke-width="2" />
          <circle cx="310" cy="63" r="5" fill="#0f172a" />
          <text x="310" y="42" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">Jacket</text>
          <text x="310" y="90" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">${T_jacket.toFixed(1)} °C</text>

          <line x1="310" y1="63" x2="350" y2="63" stroke="#475569" stroke-width="2" />
          <rect x="350" y="45" width="110" height="36" rx="5" fill="#e0f2fe" stroke="#0369a1" stroke-width="2" />
          <text x="405" y="67" text-anchor="middle" font-size="12" font-weight="700" fill="#075985">T_soil = ${T_soil.toFixed(2)}</text>

          <line x1="460" y1="63" x2="495" y2="63" stroke="#475569" stroke-width="2" />
          <rect x="495" y="34" width="90" height="58" rx="10" fill="#dcfce7" stroke="#15803d" stroke-width="2" />
          <text x="540" y="59" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">Soil Amb.</text>
          <text x="540" y="78" text-anchor="middle" font-size="13" font-weight="700" fill="#15803d">${Ta.toFixed(0)} °C</text>

          <text x="300" y="122" text-anchor="middle" font-size="11.5" fill="#475569">Thermal Ohm's Law: Heat Flow P = I² r(T_c) = ${P_loss.toFixed(1)} W/m flows left to right</text>
        </svg>
      `;
    }

    Object.values(els).forEach((el) => el.addEventListener("input", updateCable));
    container.querySelector("#m2-p-2025").addEventListener("click", () => {
      els.area.value = 240; els.tins.value = 10; els.rins.value = 4.0;
      els.h.value = 1.0; els.rsoil.value = 2.0; els.tc.value = 75; els.ta.value = 30; els.dcc.value = 0;
      updateCable();
    });
    container.querySelector("#m2-p-2023").addEventListener("click", () => {
      els.area.value = 195; els.tins.value = 10; els.rins.value = 4.0;
      els.h.value = 1.0; els.rsoil.value = 1.5; els.tc.value = 90; els.ta.value = 20; els.dcc.value = 0.25;
      updateCable();
    });
    updateCable();

    // Adiabatic lab
    const matEl = container.querySelector("#m2-mat");
    const adA = container.querySelector("#m2-ad-a");
    const adI = container.querySelector("#m2-ad-i");
    const adTi = container.querySelector("#m2-ad-ti");
    const adTm = container.querySelector("#m2-ad-tm");

    function updateAdiabatic() {
      const mat = matEl.value === "al"
        ? { rho20: 0.28e-7, alpha: 0.00403, cp: 897, dens: 2700 }
        : { rho20: 0.17e-7, alpha: 0.0040, cp: 390, dens: 8960 };
      const A = parseFloat(adA.value) * 1e-6;
      const I = parseFloat(adI.value) * 1e3;
      const Ti = parseFloat(adTi.value);
      const Tm = parseFloat(adTm.value);

      container.querySelector("#m2-ad-a-val").textContent = `${adA.value} mm²`;
      container.querySelector("#m2-ad-i-val").textContent = `${adI.value} kA`;
      container.querySelector("#m2-ad-ti-val").textContent = `${Ti} °C`;
      container.querySelector("#m2-ad-tm-val").textContent = `${Tm} °C`;

      const Krate = (mat.rho20 * I * I) / (A * A * mat.dens * mat.cp); // degC/s at 20C
      const tConst = (Tm - Ti) / Krate;
      const tExact = (1 / (mat.alpha * Krate)) * Math.log((1 + mat.alpha * (Tm - 20)) / (1 + mat.alpha * (Ti - 20)));
      const Imax1s = Math.sqrt(((A * A * mat.dens * mat.cp) / (mat.rho20 * mat.alpha * 1.0)) * Math.log((1 + mat.alpha * (Tm - 20)) / (1 + mat.alpha * (Ti - 20)))) / 1e3;

      container.querySelector("#m2-ad-kpis").innerHTML = `
        <div class="kpi">
          <div class="kpi-label">Exact Max Time (with R(T))</div>
          <div class="kpi-value" style="color:#1d4ed8;">${fmt(tExact, 2)} s</div>
          <div class="kpi-sub">Includes alpha = ${mat.alpha}</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Constant-R Time</div>
          <div class="kpi-value">${fmt(tConst, 2)} s</div>
          <div class="kpi-sub">Overestimates by ${(((tConst / tExact) - 1) * 100).toFixed(0)}%</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Max 1-sec Fault Current</div>
          <div class="kpi-value" style="color:#0f766e;">${Imax1s.toFixed(1)} kA</div>
          <div class="kpi-sub">To stay &le; ${Tm} °C after 1 s</div>
        </div>
      `;

      const tMaxPlot = tConst * 1.05;
      const w = 600, h = 230, padL = 54, padR = 20, padT = 20, padB = 36;
      const maxY = Tm * 1.1;
      const ptsConst = [];
      const ptsExact = [];
      for (let i = 0; i <= 100; i++) {
        const t = (i / 100) * tMaxPlot;
        const Tc_const = Ti + Krate * t;
        const Tc_exact = 20 + ((1 + mat.alpha * (Ti - 20)) * Math.exp(mat.alpha * Krate * t) - 1) / mat.alpha;
        const x = padL + (t / tMaxPlot) * (w - padL - padR);
        if (Tc_const <= maxY) {
          ptsConst.push(`${x.toFixed(1)},${(padT + (1 - Tc_const / maxY) * (h - padT - padB)).toFixed(1)}`);
        }
        if (Tc_exact <= maxY) {
          ptsExact.push(`${x.toFixed(1)},${(padT + (1 - Tc_exact / maxY) * (h - padT - padB)).toFixed(1)}`);
        }
      }
      const yLimit = padT + (1 - Tm / maxY) * (h - padT - padB);
      container.querySelector("#m2-ad-svg").innerHTML = `
        <svg viewBox="0 0 ${w} ${h}">
          <line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#94a3b8" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#94a3b8" />
          <line x1="${padL}" y1="${yLimit.toFixed(1)}" x2="${w - padR}" y2="${yLimit.toFixed(1)}" stroke="#dc2626" stroke-dasharray="5,4" stroke-width="1.5" />
          <text x="${w - padR - 4}" y="${(yLimit - 5).toFixed(1)}" text-anchor="end" font-size="11" fill="#dc2626">T_max = ${Tm} °C</text>
          <polyline fill="none" stroke="#94a3b8" stroke-width="2.2" stroke-dasharray="4,3" points="${ptsConst.join(" ")}" />
          <polyline fill="none" stroke="#1d4ed8" stroke-width="2.8" points="${ptsExact.join(" ")}" />
          <text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#475569">Time [s] (0 to ${fmt(tMaxPlot, 2)} s)</text>
          <text x="14" y="${h / 2}" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90 14 ${h / 2})">Temp [°C]</text>
          <rect x="${padL + 10}" y="12" width="215" height="42" rx="6" fill="#f8fafc" stroke="#dde3ee" />
          <line x1="${padL + 20}" y1="26" x2="${padL + 40}" y2="26" stroke="#1d4ed8" stroke-width="3" />
          <text x="${padL + 46}" y="30" font-size="11" fill="#0f172a">Exact with R(T) (exponential)</text>
          <line x1="${padL + 20}" y1="42" x2="${padL + 40}" y2="42" stroke="#94a3b8" stroke-width="2.5" stroke-dasharray="4,2" />
          <text x="${padL + 46}" y="46" font-size="11" fill="#0f172a">Constant R (linear approx)</text>
        </svg>
      `;
    }

    [matEl, adA, adI, adTi, adTm].forEach((el) => el.addEventListener("input", updateAdiabatic));
    container.querySelector("#m2-ad-2024").addEventListener("click", () => {
      matEl.value = "al"; adA.value = 400; adI.value = 2; adTi.value = 60; adTm.value = 250; updateAdiabatic();
    });
    container.querySelector("#m2-ad-2023").addEventListener("click", () => {
      matEl.value = "al"; adA.value = 195; adI.value = 18; adTi.value = 70; adTm.value = 250; updateAdiabatic();
    });
    updateAdiabatic();
  }

  /* =========================================================
     MODULE 3: Carson Impedance & Fault Current Lab
     ========================================================= */
  function mountM3Lab(container) {
    container.innerHTML = `
      <div class="card">
        <h2>Interactive Lab 3: Carson Earth-Return Impedance &amp; Fault Calculator</h2>
        <div class="preset-row">
          <button class="preset-chip" id="m3-p-2025">Preset: Exam 2025 (110 kV, 30 km, single)</button>
          <button class="preset-chip" id="m3-p-2024s">Preset: Exam 2024 (420 kV, 200 km, single)</button>
          <button class="preset-chip" id="m3-p-2024t">Preset: Exam 2024 (420 kV, 200 km, triplex)</button>
        </div>
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-row">
              <label>System Voltage <i>U</i><sub>LL</sub> <span id="m3-u-val">110 kV</span></label>
              <select id="m3-u">
                <option value="110" selected>110 kV</option>
                <option value="132">132 kV</option>
                <option value="220">220 kV</option>
                <option value="420">420 kV</option>
              </select>
            </div>
            <div class="control-row">
              <label>Line Length <i>d</i> <span id="m3-d-val">30 km</span></label>
              <input type="range" id="m3-d" min="10" max="300" step="5" value="30" />
            </div>
            <div class="control-row">
              <label>Soil Resistivity &rho;<sub>soil</sub> <span id="m3-rho-val">2000 Ω·m</span></label>
              <input type="range" id="m3-rho" min="100" max="5000" step="100" value="2000" />
            </div>
            <div class="control-row">
              <label>Total Phase Al Area <i>A</i> <span id="m3-a-val">195 mm²</span></label>
              <input type="range" id="m3-a" min="120" max="1200" step="5" value="195" />
            </div>
            <div class="control-row">
              <label>Bundle Subconductors <i>m</i></label>
              <select id="m3-m">
                <option value="1" selected>m = 1 (Single)</option>
                <option value="2">m = 2 (Duplex)</option>
                <option value="3">m = 3 (Triplex)</option>
              </select>
            </div>
            <div class="control-row">
              <label>Bundle Circle Radius <i>R</i><sub>0</sub> <span id="m3-r0-val">0.20 m</span></label>
              <input type="range" id="m3-r0" min="0.10" max="0.40" step="0.02" value="0.20" />
            </div>
            <div class="control-row">
              <label>Phase-to-Phase Distance <i>d</i><sub>ab</sub> <span id="m3-dab-val">4.0 m</span></label>
              <input type="range" id="m3-dab" min="2.0" max="14.0" step="0.5" value="4.0" />
            </div>
            <div class="control-row">
              <label>Parallel/Victim Wire Dist <i>d</i><sub>ca'</sub> <span id="m3-dca-val">10.0 m</span></label>
              <input type="range" id="m3-dca" min="3.0" max="30.0" step="1.0" value="10.0" />
            </div>
          </div>
          <div>
            <div class="kpi-grid" id="m3-kpis"></div>
            <div class="callout" id="m3-breakdown"></div>
          </div>
        </div>
      </div>
    `;

    const els = ["u", "d", "rho", "a", "m", "r0", "dab", "dca"].reduce((acc, k) => {
      acc[k] = container.querySelector(`#m3-${k}`);
      return acc;
    }, {});

    function updateCarson() {
      const U_LL = parseFloat(els.u.value) * 1e3;
      const d_km = parseFloat(els.d.value);
      const d = d_km * 1e3;
      const rhoSoil = parseFloat(els.rho.value);
      const A_tot = parseFloat(els.a.value) * 1e-6;
      const m = parseInt(els.m.value, 10);
      const R0 = parseFloat(els.r0.value);
      const dab = parseFloat(els.dab.value);
      const dca = parseFloat(els.dca.value);

      container.querySelector("#m3-u-val").textContent = `${els.u.value} kV`;
      container.querySelector("#m3-d-val").textContent = `${d_km} km`;
      container.querySelector("#m3-rho-val").textContent = `${rhoSoil} Ohm·m`;
      container.querySelector("#m3-a-val").textContent = `${els.a.value} mm²`;
      container.querySelector("#m3-r0-val").textContent = `${R0.toFixed(2)} m`;
      container.querySelector("#m3-dab-val").textContent = `${dab.toFixed(1)} m`;
      container.querySelector("#m3-dca-val").textContent = `${dca.toFixed(1)} m`;

      const f = 50;
      const omega = 2 * Math.PI * f;
      const H = U_LL >= 400e3 ? 20 : 10;
      const Deq = 2 * H + 658 * Math.sqrt(rhoSoil / f);

      const r_sub = Math.sqrt((A_tot / m) / Math.PI);
      const req = m === 1 ? r_sub : Math.pow(m * r_sub * Math.pow(R0, m - 1), 1 / m);

      const r_cond = 2.8e-8 / A_tot;
      const r_earth = (omega * MU0) / 8;

      const Rii = (r_cond + r_earth) * d;
      const Xii = omega * (MU0 / (2 * Math.PI)) * (0.25 + Math.log(Deq / req)) * d;
      const Zii_mag = Math.hypot(Rii, Xii);

      const Rij = r_earth * d;
      const Xij = omega * (MU0 / (2 * Math.PI)) * Math.log(Deq / dab) * d;
      const Zloop_R = 2 * (Rii - Rij);
      const Zloop_X = 2 * (Xii - Xij);
      const Zloop_mag = Math.hypot(Zloop_R, Zloop_X);

      const Xca = omega * (MU0 / (2 * Math.PI)) * Math.log(Deq / dca) * d;
      const Zca_mag = Math.hypot(Rij, Xca);

      const I_LG = (U_LL / Math.sqrt(3)) / Zii_mag;
      const I_LL = U_LL / Zloop_mag;
      const U_ind = Zca_mag * I_LG;

      container.querySelector("#m3-kpis").innerHTML = `
        <div class="kpi">
          <div class="kpi-label">L-G Fault Current</div>
          <div class="kpi-value" style="color:#1d4ed8;">${(I_LG / 1e3).toFixed(2)} kA</div>
          <div class="kpi-sub">U_ph / |Z_ii|</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">L-L Fault Current</div>
          <div class="kpi-value" style="color:#0f766e;">${(I_LL / 1e3).toFixed(2)} kA</div>
          <div class="kpi-sub">U_LL / |2(Z_ii - Z_ij)|</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Induced Open-End V</div>
          <div class="kpi-value" style="color:#b45309;">${(U_ind / 1e3).toFixed(1)} kV</div>
          <div class="kpi-sub">|Z_ca'| · I_LG (at ${dca} m)</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Bundle r_eq</div>
          <div class="kpi-value">${(req * 1e3).toFixed(1)} mm</div>
          <div class="kpi-sub">D_eq = ${Deq.toFixed(0)} m</div>
        </div>
      `;

      container.querySelector("#m3-breakdown").innerHTML = `
        <div class="callout-title">Step-by-Step Impedance Matrix Values (${d_km} km, f = 50 Hz)</div>
        <div style="font-family:var(--font-mono); font-size:13px; line-height:1.7;">
          D_eq = ${Deq.toFixed(1)} m &nbsp;|&nbsp; r_sub = ${(r_sub * 1e3).toFixed(2)} mm &nbsp;|&nbsp; r_eq = ${(req * 1e3).toFixed(2)} mm<br/>
          Z_ii = ${Rii.toFixed(2)} + j${Xii.toFixed(2)} Ohm &nbsp; (|Z_ii| = ${Zii_mag.toFixed(2)} Ohm)<br/>
          Z_ab = ${Rij.toFixed(2)} + j${Xij.toFixed(2)} Ohm &nbsp; (for d_ab = ${dab.toFixed(1)} m)<br/>
          Z_loop (L-L) = 2(Z_ii - Z_ab) = ${Zloop_R.toFixed(2)} + j${Zloop_X.toFixed(2)} Ohm &nbsp; (|Z_loop| = ${Zloop_mag.toFixed(2)} Ohm)<br/>
          Z_ca' (victim) = ${Rij.toFixed(2)} + j${Xca.toFixed(2)} Ohm &nbsp; (|Z_ca'| = ${Zca_mag.toFixed(2)} Ohm)
        </div>
      `;
    }

    Object.values(els).forEach((el) => el.addEventListener("input", updateCarson));
    container.querySelector("#m3-p-2025").addEventListener("click", () => {
      els.u.value = "110"; els.d.value = 30; els.rho.value = 2000; els.a.value = 195; els.m.value = "1"; els.dab.value = 4.0; els.dca.value = 10.0; updateCarson();
    });
    container.querySelector("#m3-p-2024s").addEventListener("click", () => {
      els.u.value = "420"; els.d.value = 200; els.rho.value = 1000; els.a.value = 800; els.m.value = "1"; els.dab.value = 10.0; els.dca.value = 10.0; updateCarson();
    });
    container.querySelector("#m3-p-2024t").addEventListener("click", () => {
      els.u.value = "420"; els.d.value = 200; els.rho.value = 1000; els.a.value = 800; els.m.value = "3"; els.r0.value = 0.20; els.dab.value = 10.0; els.dca.value = 10.0; updateCarson();
    });
    updateCarson();
  }

  /* =========================================================
     MODULE 4: Animated Wave Closing + Bewley Lattice + Arrester Lab
     ========================================================= */
  function mountM4Lab(container) {
    container.innerHTML = `
      <div class="card">
        <h2>Interactive Lab 4A: Animated Travelling Wave When a Switch Closes</h2>
        <p class="muted">Watch voltage $u(x,t)$ and current $i(x,t)$ travel down a 300 km overhead line ($Z_0 = 350\\,\\Omega$, one-way travel time $\\tau = 1\\text{ ms}$) after closing the breaker at $t = 0$. Toggle the Pre-Insertion Resistor (PIR) or drag the time slider to freeze any instant!</p>
        <div class="preset-row">
          <button class="preset-chip" id="w-p-reclose">Preset: Worst-Case Reclose (No PIR → +3U₀)</button>
          <button class="preset-chip" id="w-p-pir">Preset: Matched PIR (R = Z₀ → Calm +1U₀)</button>
          <button class="preset-chip" id="w-p-uncharged">Preset: Uncharged Line (0 → +2U₀)</button>
          <button class="preset-chip" id="w-p-short">Preset: Short-Circuit Far End (β = −1)</button>
        </div>
        <div class="sim-grid">
          <div class="sim-controls">
            <div style="display:flex; gap:8px;">
              <button class="btn-primary" id="w-play" style="flex:1;">Pause</button>
              <button class="btn-light" id="w-reset">Reset t = 0</button>
            </div>
            <div class="control-row">
              <label>Time Scrubber <i>t</i> / &tau; <span id="w-t-val">0.00 τ</span></label>
              <input type="range" id="w-t" min="0" max="4.5" step="0.01" value="0" />
            </div>
            <div class="control-row">
              <label>Playback Speed <span id="w-spd-val">0.45 τ/s</span></label>
              <input type="range" id="w-spd" min="0.15" max="1.2" step="0.05" value="0.45" />
            </div>
            <div class="control-row">
              <label>Pre-Insertion Resistor <i>R</i><sub>PIR</sub> <span id="w-r-val">0 Ω (Off)</span></label>
              <input type="range" id="w-r" min="0" max="700" step="25" value="0" />
            </div>
            <div class="control-row">
              <label>Initial Trapped Voltage <i>u</i><sub>init</sub> <span id="w-ui-val">−1.0 U₀</span></label>
              <select id="w-ui">
                <option value="-1" selected>−1.0 U₀ (Trapped opposite charge)</option>
                <option value="0">0.0 U₀ (Uncharged line)</option>
              </select>
            </div>
            <div class="control-row">
              <label>Remote End Termination</label>
              <select id="w-end">
                <option value="open" selected>Open End (Z = ∞, β = +1)</option>
                <option value="short">Short Circuit (Z = 0, β = −1)</option>
                <option value="matched">Matched Load (Z = Z₀, β = 0)</option>
              </select>
            </div>
            <div class="callout" id="w-narration" style="margin:4px 0 0; font-size:12.5px; line-height:1.45;"></div>
          </div>
          <div>
            <div class="kpi-grid" id="w-kpis"></div>
            <div class="svg-stage" id="w-svg"></div>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>Interactive Lab 4B: Bewley Lattice Tower-Top Voltage Plotter</h2>
        <p class="muted">Simulates a step lightning strike hitting a tower top connected to shield wire(s) and footing resistance R_e. Plots u_top(t) from 0 to 10·tau_t.</p>
        <div class="preset-row">
          <button class="preset-chip" id="m4-p-2024">Preset: Exam 2024/2020 (R_e = 0, Z_t = 60, Z_s = 480)</button>
          <button class="preset-chip" id="m4-p-re">Preset: Non-zero Footing (R_e = 20 Ohm)</button>
        </div>
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-row">
              <label>Lightning Step Current <i>I</i><sub>0</sub> <span id="m4-i0-val">10 kA</span></label>
              <input type="range" id="m4-i0" min="5" max="50" step="1" value="10" />
            </div>
            <div class="control-row">
              <label>Shield Wire <i>Z</i><sub>s</sub> <span id="m4-zs-val">480 Ω</span></label>
              <input type="range" id="m4-zs" min="250" max="600" step="10" value="480" />
            </div>
            <div class="control-row">
              <label>Shield Wires Connected at Top</label>
              <select id="m4-nsw">
                <option value="2" selected>2 directions (Z_above = Z_s / 2)</option>
                <option value="1">1 direction / end tower (Z_above = Z_s)</option>
              </select>
            </div>
            <div class="control-row">
              <label>Tower Wave Impedance <i>Z</i><sub>t</sub> <span id="m4-zt-val">60 Ω</span></label>
              <input type="range" id="m4-zt" min="40" max="200" step="10" value="60" />
            </div>
            <div class="control-row">
              <label>Tower Footing Resistance <i>R</i><sub>e</sub> <span id="m4-re-val">0 Ω</span></label>
              <input type="range" id="m4-re" min="0" max="80" step="2" value="0" />
            </div>
          </div>
          <div>
            <div class="kpi-grid" id="m4-kpis"></div>
            <div class="svg-stage" id="m4-svg"></div>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>Interactive Lab 4C: Surge Arrester Distance Margin (Substation Transformer)</h2>
        <p class="muted">When a surge arrester clamps at U_p, an open-circuit transformer located at distance d still sees a higher voltage U_max = U_p + 2·s·(d/v) because of travel time delay.</p>
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-row">
              <label>Incoming Wave Steepness s <span id="m4-s-val">1000 kV/us</span></label>
              <input type="range" id="m4-s" min="200" max="2500" step="100" value="1000" />
            </div>
            <div class="control-row">
              <label>Arrester Protection Level U_p <span id="m4-up-val">600 kV</span></label>
              <input type="range" id="m4-up" min="300" max="1000" step="25" value="600" />
            </div>
            <div class="control-row">
              <label>Distance Arrester to Transformer d <span id="m4-dist-val">30 m</span></label>
              <input type="range" id="m4-dist" min="5" max="100" step="5" value="30" />
            </div>
          </div>
          <div>
            <div class="kpi-grid" id="m4-arr-kpis"></div>
            <div class="callout">
              <div class="callout-title">Key Rule for Exam Problems 4 &amp; 5</div>
              With propagation speed v = 300 m/us in air, every 15 meters between the surge arrester and the transformer adds 0.05 us of one-way delay (0.10 us round trip), raising the open-end transformer peak by 2·s·tau (capped at 2·U_p if the wave already clamped before reflection returns).
            </div>
          </div>
        </div>
      </div>
    `;

    // === Lab 4A: Animated Line Closing & Wave Reflection Simulator ===
    const Z0_LINE = 350; // Ohm
    const wPlayBtn = container.querySelector("#w-play");
    const wResetBtn = container.querySelector("#w-reset");
    const wTEl = container.querySelector("#w-t");
    const wSpdEl = container.querySelector("#w-spd");
    const wREl = container.querySelector("#w-r");
    const wUiEl = container.querySelector("#w-ui");
    const wEndEl = container.querySelector("#w-end");
    const wKpis = container.querySelector("#w-kpis");
    const wSvg = container.querySelector("#w-svg");
    const wNarr = container.querySelector("#w-narration");

    let wPlaying = true;
    let wTime = 0.0;
    let wLastTs = null;

    function getWaveParams() {
      const R = parseFloat(wREl.value);
      const uInit = parseFloat(wUiEl.value);
      const endMode = wEndEl.value;
      const betaL = endMode === "open" ? 1 : endMode === "short" ? -1 : 0;
      const betaS = (R - Z0_LINE) / (R + Z0_LINE);
      const w0 = (Z0_LINE / (R + Z0_LINE)) * (1.0 - uInit); // first forward wave (in units of U0)
      return { R, uInit, endMode, betaL, betaS, w0 };
    }

    // Exact wave superposition at normalized position xi in [0, 1] and normalized time T = t / tau
    function evalWave(xi, T, p) {
      let u = p.uInit;
      let curr = 0; // in units of U0 / Z0
      for (let k = 0; k <= 4; k++) {
        const wkPlus = p.w0 * Math.pow(p.betaL * p.betaS, k);
        if (Math.abs(wkPlus) < 1e-4) break;
        if (T >= 2 * k + xi) {
          u += wkPlus;
          curr += wkPlus;
        }
        const wkMinus = p.betaL * wkPlus;
        if (Math.abs(wkMinus) >= 1e-4 && T >= 2 * k + 2 - xi) {
          u += wkMinus;
          curr -= wkMinus;
        }
      }
      return { u, curr };
    }

    function renderWaveFrame() {
      const p = getWaveParams();
      const T = wTime;

      container.querySelector("#w-t-val").textContent = `${T.toFixed(2)} τ (${T.toFixed(2)} ms)`;
      container.querySelector("#w-spd-val").textContent = `${parseFloat(wSpdEl.value).toFixed(2)} τ/s`;
      container.querySelector("#w-r-val").textContent = p.R === 0 ? "0 Ω (No PIR)" : p.R === Z0_LINE ? `${p.R} Ω (= Z₀ Matched!)` : `${p.R} Ω`;
      container.querySelector("#w-ui-val").textContent = p.uInit < 0 ? "−1.0 U₀" : "0.0 U₀";

      const atA = evalWave(0.001, T, p);
      const atB = evalWave(0.999, T, p);

      // Compute peak remote-end voltage over [0, T]
      let peakB = Math.abs(p.uInit);
      let signedPeakB = p.uInit;
      for (let ts = 0; ts <= T + 0.001; ts += 0.05) {
        const v = evalWave(0.999, Math.min(ts, T), p).u;
        if (Math.abs(v) > peakB) {
          peakB = Math.abs(v);
          signedPeakB = v;
        }
      }
      if (Math.abs(atB.u) > peakB) {
        peakB = Math.abs(atB.u);
        signedPeakB = atB.u;
      }

      // Active wave front location and amplitude
      const leg = Math.floor(T); // 0: 0->1 (fwd), 1: 1->2 (bwd), 2: 2->3 (fwd)...
      const frac = T - leg;
      const isFwd = leg % 2 === 0;
      const kLeg = Math.floor(leg / 2);
      const frontXi = isFwd ? frac : 1 - frac;
      const frontAmp = isFwd
        ? p.w0 * Math.pow(p.betaL * p.betaS, kLeg)
        : p.betaL * p.w0 * Math.pow(p.betaL * p.betaS, kLeg);
      const hasFront = T > 0.005 && Math.abs(frontAmp) > 0.02;

      // Narration explaining the live physics
      let narr = "";
      if (T < 0.02) {
        narr = `<strong>t = 0 (Switch Closing):</strong> Source (+1.0 U₀) connects to the line (initial voltage ${p.uInit.toFixed(1)} U₀). First forward step launched: <strong>Δu = ${p.w0 >= 0 ? "+" : ""}${p.w0.toFixed(2)} U₀</strong>.`;
      } else if (leg === 0) {
        narr = `<strong>1st Forward Wave (→):</strong> Charging fresh meters of line at 300 m/μs. Behind the front: u = ${atA.u.toFixed(2)} U₀ and current I = +${atA.curr.toFixed(2)} I₀. Ahead of it: the far end still sits at ${p.uInit.toFixed(1)} U₀ and does NOT know the switch closed yet!`;
      } else if (leg === 1) {
        if (p.endMode === "open") {
          narr = `<strong>Reflected at Open End (←):</strong> Water hammer! Rushing current hits the open end (I = 0), launching a backward wave Δu = +${frontAmp.toFixed(2)} U₀. Behind the returning front, current drops to <strong>0 A</strong> while voltage jumps to <strong>${atB.u >= 0 ? "+" : ""}${atB.u.toFixed(2)} U₀</strong>!`;
        } else if (p.endMode === "short") {
          narr = `<strong>Reflected at Short Circuit (←):</strong> Voltage is forced to 0 V (β = −1), launching an inverted wave Δu = ${frontAmp.toFixed(2)} U₀ back toward the source while current DOUBLES to +${atB.curr.toFixed(2)} I₀!`;
        } else {
          narr = `<strong>Matched Load (β = 0):</strong> The wave is 100% absorbed at the far end! No reflection travels back; the entire line sits calmly at steady state.`;
        }
      } else if (!hasFront) {
        narr = `<strong>Wave Absorbed!</strong> Because R = Z₀ (β_src = 0) or the load is matched, reflections died out cleanly. The line rests calmly at u = ${atB.u.toFixed(2)} U₀ with I = ${atB.curr.toFixed(2)} I₀.`;
      } else {
        narr = `<strong>Bounce #${leg} (${isFwd ? "→ Forward" : "← Reflected"}):</strong> Wave step Δu = ${frontAmp >= 0 ? "+" : ""}${frontAmp.toFixed(2)} U₀ travelling across the line (β_src = ${p.betaS.toFixed(2)}, β_end = ${p.betaL}).`;
      }
      wNarr.innerHTML = narr;

      const uColor = Math.abs(atB.u) > 2.05 ? "#dc2626" : Math.abs(atB.u) > 1.55 ? "#b45309" : "#15803d";
      wKpis.innerHTML = `
        <div class="kpi">
          <div class="kpi-label">Remote End u_B(t)</div>
          <div class="kpi-value" style="color:${uColor};">${atB.u >= 0 ? "+" : ""}${atB.u.toFixed(2)} U₀</div>
          <div class="kpi-sub">Peak so far: ${signedPeakB >= 0 ? "+" : ""}${signedPeakB.toFixed(2)} U₀</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Source End u_A(t)</div>
          <div class="kpi-value" style="color:#1d4ed8;">${atA.u >= 0 ? "+" : ""}${atA.u.toFixed(2)} U₀</div>
          <div class="kpi-sub">Current i_A = ${atA.curr >= 0 ? "+" : ""}${atA.curr.toFixed(2)} I₀</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Initial Step Δu₀</div>
          <div class="kpi-value">${p.w0 >= 0 ? "+" : ""}${p.w0.toFixed(2)} U₀</div>
          <div class="kpi-sub">Z₀/(R+Z₀) = ${(Z0_LINE / (p.R + Z0_LINE)).toFixed(2)}</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Reflections</div>
          <div class="kpi-value">β_end=${p.betaL}, β_src=${p.betaS.toFixed(2)}</div>
          <div class="kpi-sub">${p.R === Z0_LINE ? "PIR absorbs returning wave!" : p.R === 0 ? "Stiff source (β_src = −1)" : "Partial PIR damping"}</div>
        </div>
      `;

      // Build 3-panel SVG (Voltage vs x, Current vs x, u_B vs t)
      const W = 680, H = 485;
      const padL = 56, padR = 24, plotW = W - padL - padR;

      // Panel 1: Voltage u(x, t) in [-1.5, +3.5]
      const y1T = 28, y1H = 148, y1B = y1T + y1H;
      const uMin = -1.5, uMax = 3.5;
      const toY1 = (u) => y1T + ((uMax - u) / (uMax - uMin)) * y1H;

      // Panel 2: Current i(x, t) in [-2.8, +4.2]
      const y2T = 204, y2H = 112, y2B = y2T + y2H;
      const iMin = -2.8, iMax = 4.2;
      const toY2 = (c) => y2T + ((iMax - c) / (iMax - iMin)) * y2H;

      // Panel 3: Scope u_B(t) for t in [0, 4.5]
      const y3T = 346, y3H = 112, y3B = y3T + y3H;
      const toY3 = (u) => y3T + ((uMax - u) / (uMax - uMin)) * y3H;
      const toX3 = (tVal) => padL + (tVal / 4.5) * plotW;

      const N = 180;
      const uPts = [], uFill = [`${padL},${toY1(0).toFixed(1)}`];
      const iPts = [], iFill = [`${padL},${toY2(0).toFixed(1)}`];
      for (let j = 0; j <= N; j++) {
        const xi = j / N;
        const x = padL + xi * plotW;
        const val = evalWave(xi, T, p);
        const yu = toY1(Math.max(uMin, Math.min(uMax, val.u)));
        const yi = toY2(Math.max(iMin, Math.min(iMax, val.curr)));
        uPts.push(`${x.toFixed(1)},${yu.toFixed(1)}`);
        uFill.push(`${x.toFixed(1)},${yu.toFixed(1)}`);
        iPts.push(`${x.toFixed(1)},${yi.toFixed(1)}`);
        iFill.push(`${x.toFixed(1)},${yi.toFixed(1)}`);
      }
      uFill.push(`${(padL + plotW).toFixed(1)},${toY1(0).toFixed(1)}`);
      iFill.push(`${(padL + plotW).toFixed(1)},${toY2(0).toFixed(1)}`);

      // Scope trace up to T (and faint preview up to 4.5)
      const scopePreview = [];
      const scopeLive = [];
      for (let j = 0; j <= 180; j++) {
        const tv = (j / 180) * 4.5;
        const uv = evalWave(0.999, tv, p).u;
        const pt = `${toX3(tv).toFixed(1)},${toY3(Math.max(uMin, Math.min(uMax, uv))).toFixed(1)}`;
        scopePreview.push(pt);
        if (tv <= T + 0.005) scopeLive.push(pt);
      }

      const fx = padL + frontXi * plotW;
      const frontSvg = hasFront
        ? `
          <line x1="${fx.toFixed(1)}" y1="${y1T}" x2="${fx.toFixed(1)}" y2="${y2B}" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,4" />
          <circle cx="${fx.toFixed(1)}" cy="${toY1(Math.max(uMin, Math.min(uMax, evalWave(Math.max(0.001, Math.min(0.999, frontXi + (isFwd ? -0.02 : 0.02))), T, p).u))).toFixed(1)}" r="5.5" fill="#dc2626" stroke="#fff" stroke-width="2" />
          <rect x="${Math.min(W - padR - 142, Math.max(padL + 4, fx - 68)).toFixed(1)}" y="${y1T + 4}" width="138" height="20" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.2" />
          <text x="${Math.min(W - padR - 73, Math.max(padL + 73, fx + 1)).toFixed(1)}" y="${y1T + 18}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">${isFwd ? "→ Fwd" : "← Refl"} Δu = ${frontAmp >= 0 ? "+" : ""}${frontAmp.toFixed(2)} U₀</text>
        `
        : "";

      const endLabel = p.endMode === "open" ? "Open End (Z=∞)" : p.endMode === "short" ? "Short End (Z=0)" : "Matched (Z=Z₀)";

      wSvg.innerHTML = `
        <svg viewBox="0 0 ${W} ${H}">
          <!-- Panel 1: Voltage u(x, t) -->
          <text x="${padL}" y="18" font-size="12" font-weight="700" fill="#1e3a8a">1. Voltage Along Line u(x, t)   [Source A (+1 U₀${p.R > 0 ? ` + PIR ${p.R}Ω` : ""}) → ${endLabel}]</text>
          <!-- Danger zone > +2 U0 -->
          <rect x="${padL}" y="${y1T}" width="${plotW}" height="${(toY1(2) - y1T).toFixed(1)}" fill="rgba(220,38,38,0.08)" />
          <line x1="${padL}" y1="${toY1(2).toFixed(1)}" x2="${padL + plotW}" y2="${toY1(2).toFixed(1)}" stroke="#fca5a5" stroke-dasharray="4,4" />
          <text x="${padL + plotW - 4}" y="${(toY1(2) - 4).toFixed(1)}" text-anchor="end" font-size="10" font-weight="700" fill="#dc2626">Overvoltage zone (&gt; 2 U₀)</text>

          ${[-1, 0, 1, 2, 3].map((v) => `
            <line x1="${padL}" y1="${toY1(v).toFixed(1)}" x2="${padL + plotW}" y2="${toY1(v).toFixed(1)}" stroke="${v === 0 ? "#64748b" : "#e2e8f0"}" stroke-width="${v === 0 ? 1.4 : 1}" />
            <text x="${padL - 7}" y="${(toY1(v) + 4).toFixed(1)}" text-anchor="end" font-size="10.5" fill="#475569">${v > 0 ? "+" + v : v} U₀</text>
          `).join("")}
          <polygon points="${uFill.join(" ")}" fill="rgba(29,78,216,0.16)" />
          <polyline points="${uPts.join(" ")}" fill="none" stroke="#1d4ed8" stroke-width="3" />
          <rect x="${padL}" y="${y1T}" width="${plotW}" height="${y1H}" fill="none" stroke="#cbd5e1" />

          <!-- Panel 2: Current i(x, t) -->
          <text x="${padL}" y="${y2T - 8}" font-size="12" font-weight="700" fill="#0f766e">2. Current Along Line i(x, t)   [units of I₀ = U₀ / Z₀]</text>
          ${[-2, 0, 2, 4].map((v) => `
            <line x1="${padL}" y1="${toY2(v).toFixed(1)}" x2="${padL + plotW}" y2="${toY2(v).toFixed(1)}" stroke="${v === 0 ? "#64748b" : "#e2e8f0"}" stroke-width="${v === 0 ? 1.4 : 1}" />
            <text x="${padL - 7}" y="${(toY2(v) + 4).toFixed(1)}" text-anchor="end" font-size="10.5" fill="#475569">${v > 0 ? "+" + v : v} I₀</text>
          `).join("")}
          <polygon points="${iFill.join(" ")}" fill="rgba(15,118,110,0.18)" />
          <polyline points="${iPts.join(" ")}" fill="none" stroke="#0f766e" stroke-width="2.8" />
          <rect x="${padL}" y="${y2T}" width="${plotW}" height="${y2H}" fill="none" stroke="#cbd5e1" />
          <text x="${padL}" y="${y2B + 14}" font-size="10.5" font-weight="600" fill="#475569">x = 0 km (Source Breaker)</text>
          <text x="${padL + plotW}" y="${y2B + 14}" text-anchor="end" font-size="10.5" font-weight="600" fill="#475569">x = 300 km (${endLabel})</text>

          ${frontSvg}

          <!-- Panel 3: Scope u_B(t) vs Time -->
          <text x="${padL}" y="${y3T - 8}" font-size="12" font-weight="700" fill="#92400e">3. Remote-End Voltage Over Time u_B(t)   [0 to 4.5 τ]</text>
          ${[-1, 0, 1, 2, 3].map((v) => `
            <line x1="${padL}" y1="${toY3(v).toFixed(1)}" x2="${padL + plotW}" y2="${toY3(v).toFixed(1)}" stroke="${v === 0 ? "#64748b" : "#e2e8f0"}" stroke-width="${v === 0 ? 1.3 : 1}" />
            <text x="${padL - 7}" y="${(toY3(v) + 4).toFixed(1)}" text-anchor="end" font-size="10" fill="#475569">${v > 0 ? "+" + v : v}</text>
          `).join("")}
          ${[0, 1, 2, 3, 4].map((tv) => `
            <line x1="${toX3(tv).toFixed(1)}" y1="${y3T}" x2="${toX3(tv).toFixed(1)}" y2="${y3B}" stroke="#e2e8f0" />
            <text x="${toX3(tv).toFixed(1)}" y="${y3B + 14}" text-anchor="middle" font-size="10.5" fill="#475569">${tv}τ</text>
          `).join("")}
          <polyline points="${scopePreview.join(" ")}" fill="none" stroke="#cbd5e1" stroke-width="2" stroke-dasharray="4,3" />
          <polyline points="${scopeLive.join(" ")}" fill="none" stroke="#b45309" stroke-width="3" />
          <circle cx="${toX3(T).toFixed(1)}" cy="${toY3(Math.max(uMin, Math.min(uMax, atB.u))).toFixed(1)}" r="5.5" fill="#dc2626" stroke="#fff" stroke-width="2" />
          <rect x="${padL}" y="${y3T}" width="${plotW}" height="${y3H}" fill="none" stroke="#cbd5e1" />
        </svg>
      `;
    }

    function waveLoop(ts) {
      if (!document.body.contains(container)) return;
      if (wPlaying) {
        if (wLastTs !== null) {
          const dtSec = Math.min(0.08, (ts - wLastTs) / 1000);
          wTime += dtSec * parseFloat(wSpdEl.value);
          if (wTime > 4.5) wTime = 0;
          wTEl.value = wTime.toFixed(2);
          renderWaveFrame();
        }
        wLastTs = ts;
      } else {
        wLastTs = null;
      }
      requestAnimationFrame(waveLoop);
    }

    wPlayBtn.addEventListener("click", () => {
      wPlaying = !wPlaying;
      wPlayBtn.textContent = wPlaying ? "Pause" : "Play Animation";
      wLastTs = null;
    });
    wResetBtn.addEventListener("click", () => {
      wTime = 0;
      wTEl.value = 0;
      wLastTs = null;
      renderWaveFrame();
    });
    wTEl.addEventListener("input", () => {
      wTime = parseFloat(wTEl.value);
      wPlaying = false;
      wPlayBtn.textContent = "Play Animation";
      renderWaveFrame();
    });
    [wSpdEl, wREl, wUiEl, wEndEl].forEach((el) => el.addEventListener("input", renderWaveFrame));

    container.querySelector("#w-p-reclose").addEventListener("click", () => {
      wREl.value = 0; wUiEl.value = "-1"; wEndEl.value = "open"; wTime = 0; wPlaying = true; wPlayBtn.textContent = "Pause"; renderWaveFrame();
    });
    container.querySelector("#w-p-pir").addEventListener("click", () => {
      wREl.value = 350; wUiEl.value = "-1"; wEndEl.value = "open"; wTime = 0; wPlaying = true; wPlayBtn.textContent = "Pause"; renderWaveFrame();
    });
    container.querySelector("#w-p-uncharged").addEventListener("click", () => {
      wREl.value = 0; wUiEl.value = "0"; wEndEl.value = "open"; wTime = 0; wPlaying = true; wPlayBtn.textContent = "Pause"; renderWaveFrame();
    });
    container.querySelector("#w-p-short").addEventListener("click", () => {
      wREl.value = 0; wUiEl.value = "0"; wEndEl.value = "short"; wTime = 0; wPlaying = true; wPlayBtn.textContent = "Pause"; renderWaveFrame();
    });

    renderWaveFrame();
    requestAnimationFrame(waveLoop);

    const i0El = container.querySelector("#m4-i0");
    const zsEl = container.querySelector("#m4-zs");
    const nswEl = container.querySelector("#m4-nsw");
    const ztEl = container.querySelector("#m4-zt");
    const reEl = container.querySelector("#m4-re");

    function updateLattice() {
      const I0 = parseFloat(i0El.value); // kA
      const Zs = parseFloat(zsEl.value);
      const nsw = parseInt(nswEl.value, 10);
      const Zt = parseFloat(ztEl.value);
      const Re = parseFloat(reEl.value);

      container.querySelector("#m4-i0-val").textContent = `${I0} kA`;
      container.querySelector("#m4-zs-val").textContent = `${Zs} Ohm`;
      container.querySelector("#m4-zt-val").textContent = `${Zt} Ohm`;
      container.querySelector("#m4-re-val").textContent = `${Re} Ohm`;

      const Zabove = Zs / nsw;
      const Zeff = (Zt * Zabove) / (Zt + Zabove);
      const u0 = I0 * Zeff; // kV
      const betaG = (Re - Zt) / (Re + Zt);
      const betaTop = (Zabove - Zt) / (Zabove + Zt);
      const alphaTop = 1 + betaTop;

      // Compute tower-top voltage at intervals [0,2), [2,4), [4,6), [6,8), [8,10]
      const levels = [u0];
      let downWave = u0;
      for (let step = 1; step <= 5; step++) {
        const upWave = downWave * betaG;
        const nextU = levels[levels.length - 1] + upWave * alphaTop;
        levels.push(nextU);
        downWave = upWave * betaTop;
      }
      const uInf = I0 * ((Re * Zabove) / (Re + Zabove));
      const uPeak = Math.max(...levels);

      container.querySelector("#m4-kpis").innerHTML = `
        <div class="kpi">
          <div class="kpi-label">Initial Voltage u(0)</div>
          <div class="kpi-value" style="color:#1d4ed8;">${u0.toFixed(0)} kV</div>
          <div class="kpi-sub">Z_eff = ${Zeff.toFixed(1)} Ohm</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Peak Voltage</div>
          <div class="kpi-value">${uPeak.toFixed(0)} kV</div>
          <div class="kpi-sub">Steady state: ${uInf.toFixed(0)} kV</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Ground Reflection β_g</div>
          <div class="kpi-value">${betaG.toFixed(2)}</div>
          <div class="kpi-sub">Top Reflection β_top = ${betaTop.toFixed(2)}</div>
        </div>
      `;

      const w = 600, h = 250, padL = 58, padR = 20, padT = 22, padB = 36;
      const maxVal = Math.max(Math.abs(uPeak), ...levels.map(Math.abs), 100) * 1.15;
      const minVal = Math.min(0, ...levels) * 1.15;
      const span = maxVal - minVal || 1;
      const toX = (tau) => padL + (tau / 10) * (w - padL - padR);
      const toY = (v) => padT + ((maxVal - v) / span) * (h - padT - padB);

      let path = `M ${toX(0).toFixed(1)} ${toY(0).toFixed(1)}`;
      for (let k = 0; k < 5; k++) {
        const tStart = k * 2;
        const tEnd = (k + 1) * 2;
        path += ` L ${toX(tStart).toFixed(1)} ${toY(levels[k]).toFixed(1)} L ${toX(tEnd).toFixed(1)} ${toY(levels[k]).toFixed(1)}`;
      }

      const yZero = toY(0);
      const yInf = toY(uInf);
      const labels = levels.slice(0, 5).map((v, k) => {
        const x = toX(k * 2 + 1);
        const y = toY(v) - 7;
        return `<text x="${x.toFixed(1)}" y="${Math.max(15, y).toFixed(1)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">${v.toFixed(0)}</text>`;
      }).join("");

      container.querySelector("#m4-svg").innerHTML = `
        <svg viewBox="0 0 ${w} ${h}">
          <line x1="${padL}" y1="${yZero.toFixed(1)}" x2="${w - padR}" y2="${yZero.toFixed(1)}" stroke="#94a3b8" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#94a3b8" />
          <line x1="${padL}" y1="${yInf.toFixed(1)}" x2="${w - padR}" y2="${yInf.toFixed(1)}" stroke="#0f766e" stroke-dasharray="4,4" />
          <path d="${path}" fill="none" stroke="#1d4ed8" stroke-width="2.8" />
          ${labels}
          ${[0, 2, 4, 6, 8, 10].map((t) => `<text x="${toX(t).toFixed(1)}" y="${h - 16}" text-anchor="middle" font-size="10.5" fill="#475569">${t}τ</text>`).join("")}
          <text x="14" y="${h / 2}" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90 14 ${h / 2})">Tower Top [kV]</text>
        </svg>
      `;
    }

    [i0El, zsEl, nswEl, ztEl, reEl].forEach((el) => el.addEventListener("input", updateLattice));
    container.querySelector("#m4-p-2024").addEventListener("click", () => {
      i0El.value = 10; zsEl.value = 480; nswEl.value = "2"; ztEl.value = 60; reEl.value = 0; updateLattice();
    });
    container.querySelector("#m4-p-re").addEventListener("click", () => {
      i0El.value = 10; zsEl.value = 480; nswEl.value = "1"; ztEl.value = 100; reEl.value = 20; updateLattice();
    });
    updateLattice();

    // Arrester distance calculator
    const sEl = container.querySelector("#m4-s");
    const upEl = container.querySelector("#m4-up");
    const distEl = container.querySelector("#m4-dist");

    function updateArrester() {
      const s = parseFloat(sEl.value); // kV/us
      const up = parseFloat(upEl.value); // kV
      const d = parseFloat(distEl.value); // m
      container.querySelector("#m4-s-val").textContent = `${s} kV/us`;
      container.querySelector("#m4-up-val").textContent = `${up} kV`;
      container.querySelector("#m4-dist-val").textContent = `${d} m`;

      const tau = d / 300; // us
      const uMax = Math.min(2 * up, up + 2 * s * tau);
      container.querySelector("#m4-arr-kpis").innerHTML = `
        <div class="kpi">
          <div class="kpi-label">One-way Travel Time τ</div>
          <div class="kpi-value">${tau.toFixed(3)} us</div>
          <div class="kpi-sub">d / 300 m/us</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Max Transformer Voltage</div>
          <div class="kpi-value" style="color:#b91c1c;">${uMax.toFixed(0)} kV</div>
          <div class="kpi-sub">min(2·U_p, U_p + 2·s·τ)</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Extra Voltage Over U_p</div>
          <div class="kpi-value">+${(uMax - up).toFixed(0)} kV</div>
          <div class="kpi-sub">${((uMax / up - 1) * 100).toFixed(1)}% above protection level</div>
        </div>
      `;
    }
    [sEl, upEl, distEl].forEach((el) => el.addEventListener("input", updateArrester));
    updateArrester();
  }

  /* =========================================================
     MODULE 5: Ferranti Effect + Insulation Coordination Lab
     ========================================================= */
  function mountM5Lab(container) {
    container.innerHTML = `
      <div class="card">
        <h2>Interactive Lab 5A: Long Cable Ferranti Effect &amp; Resonance Visualizer</h2>
        <div class="preset-row">
          <button class="preset-chip" id="m5-p-2025">Preset: Exam 2025 (100 km, 220 kV, ε_r=2)</button>
          <button class="preset-chip" id="m5-p-2026">Preset: Exam 2026 (100 km, 400 kV, ε_r=2.3)</button>
        </div>
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-row">
              <label>Cable Length d <span id="m5-d-val">100 km</span></label>
              <input type="range" id="m5-d" min="20" max="400" step="10" value="100" />
            </div>
            <div class="control-row">
              <label>Insulation Permittivity ε_r <span id="m5-er-val">2.0</span></label>
              <input type="range" id="m5-er" min="1.0" max="4.5" step="0.1" value="2.0" />
            </div>
            <div class="control-row">
              <label>System Voltage U_LL <span id="m5-u-val">220 kV</span></label>
              <select id="m5-u">
                <option value="110">110 kV</option>
                <option value="220" selected>220 kV</option>
                <option value="400">400 kV</option>
              </select>
            </div>
            <div class="control-row">
              <label>Insulation Thickness t_ins <span id="m5-t-val">20 mm</span></label>
              <input type="range" id="m5-t" min="10" max="35" step="1" value="20" />
            </div>
          </div>
          <div>
            <div class="kpi-grid" id="m5-ferr-kpis"></div>
            <div class="svg-stage" id="m5-ferr-svg"></div>
          </div>
        </div>
      </div>

      <div class="card">
        <h2>Interactive Lab 5B: Insulation Coordination Risk Integrator (Exam 2025)</h2>
        <p class="muted">Visualizes overvoltage density f(U) = 1.25e-5·(400 - U) and bushing flashover P(U) (step at 300 kV). Slide the ideal surge arrester level U_p to see the shaded risk area shrink below 0.5%.</p>
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-row">
              <label>Ideal Surge Arrester Level U_p <span id="m5-up-val">400 kV (No Arrester)</span></label>
              <input type="range" id="m5-up" min="280" max="400" step="1" value="400" />
            </div>
            <div class="control-row">
              <label>Bushing Breakdown Threshold U_b <span id="m5-ub-val">300 kV</span></label>
              <input type="range" id="m5-ub" min="200" max="360" step="5" value="300" />
            </div>
          </div>
          <div>
            <div class="kpi-grid" id="m5-risk-kpis"></div>
            <div class="svg-stage" id="m5-risk-svg"></div>
          </div>
        </div>
      </div>
    `;

    // Ferranti
    const dEl = container.querySelector("#m5-d");
    const erEl = container.querySelector("#m5-er");
    const uEl = container.querySelector("#m5-u");
    const tEl = container.querySelector("#m5-t");

    function updateFerranti() {
      const d_km = parseFloat(dEl.value);
      const d = d_km * 1e3;
      const er = parseFloat(erEl.value);
      const U_LL = parseFloat(uEl.value) * 1e3;
      const U_ph = U_LL / Math.sqrt(3);
      const t_ins = parseFloat(tEl.value);

      container.querySelector("#m5-d-val").textContent = `${d_km} km`;
      container.querySelector("#m5-er-val").textContent = er.toFixed(1);
      container.querySelector("#m5-u-val").textContent = `${uEl.value} kV`;
      container.querySelector("#m5-t-val").textContent = `${t_ins} mm`;

      const r1 = Math.sqrt(1000 / Math.PI); // 1000 mm2 conductor -> 17.84 mm
      const r2 = r1 + t_ins;
      const lnRatio = Math.log(r2 / r1);
      const c = (2 * Math.PI * er * EPS0) / lnRatio;
      const l = (MU0 / (2 * Math.PI)) * lnRatio;
      const Zc = Math.sqrt(l / c);
      const omega = 2 * Math.PI * 50;
      const beta = omega * Math.sqrt(l * c);
      const theta = beta * d;

      const ratio = 1 / Math.cos(theta);
      const risePct = (ratio - 1) * 100;
      const Ia_open = (U_ph / Zc) * Math.tan(theta);
      const Ib_sc = U_ph / (Zc * Math.sin(theta));
      const f_res = C0 / (4 * d * Math.sqrt(er)); // quarter-wave resonance

      container.querySelector("#m5-ferr-kpis").innerHTML = `
        <div class="kpi">
          <div class="kpi-label">Ferranti Voltage Rise</div>
          <div class="kpi-value" style="color:#1d4ed8;">+${risePct.toFixed(2)}%</div>
          <div class="kpi-sub">U_B / U_A = ${ratio.toFixed(4)}</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Open Charging Current</div>
          <div class="kpi-value">${Ia_open.toFixed(0)} A</div>
          <div class="kpi-sub">Z_c = ${Zc.toFixed(1)} Ohm</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Short-Circuit I_B</div>
          <div class="kpi-value">${(Ib_sc / 1e3).toFixed(2)} kA</div>
          <div class="kpi-sub">β·d = ${theta.toFixed(3)} rad</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">1st Resonance Freq</div>
          <div class="kpi-value" style="color:#b45309;">${f_res.toFixed(0)} Hz</div>
          <div class="kpi-sub">Harmonic ~${(f_res / 50).toFixed(1)}th</div>
        </div>
      `;

      const w = 600, h = 210, padL = 54, padR = 24, padT = 20, padB = 34;
      const maxU = Math.max(1.06, ratio * 1.03);
      const minU = 0.98;
      const pts = [];
      for (let i = 0; i <= 80; i++) {
        const frac = i / 80;
        const uVal = Math.cos(theta * (1 - frac)) / Math.cos(theta);
        const x = padL + frac * (w - padL - padR);
        const y = padT + ((maxU - uVal) / (maxU - minU)) * (h - padT - padB);
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }
      const yBase = padT + ((maxU - 1.0) / (maxU - minU)) * (h - padT - padB);

      container.querySelector("#m5-ferr-svg").innerHTML = `
        <svg viewBox="0 0 ${w} ${h}">
          <line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#94a3b8" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#94a3b8" />
          <line x1="${padL}" y1="${yBase.toFixed(1)}" x2="${w - padR}" y2="${yBase.toFixed(1)}" stroke="#94a3b8" stroke-dasharray="4,4" />
          <polyline fill="none" stroke="#1d4ed8" stroke-width="3" points="${pts.join(" ")}" />
          <text x="${w - padR - 4}" y="${(padT + 14).toFixed(1)}" text-anchor="end" font-size="11.5" font-weight="700" fill="#1d4ed8">Open End U_B = ${ratio.toFixed(3)} p.u.</text>
          <text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#475569">Distance from Source A to Open End B [0 to ${d_km} km]</text>
          <text x="14" y="${h / 2}" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90 14 ${h / 2})">U(x) / U_A</text>
        </svg>
      `;
    }

    [dEl, erEl, uEl, tEl].forEach((el) => el.addEventListener("input", updateFerranti));
    container.querySelector("#m5-p-2025").addEventListener("click", () => {
      dEl.value = 100; erEl.value = 2.0; uEl.value = "220"; tEl.value = 20; updateFerranti();
    });
    container.querySelector("#m5-p-2026").addEventListener("click", () => {
      dEl.value = 100; erEl.value = 2.3; uEl.value = "400"; tEl.value = 30; updateFerranti();
    });
    updateFerranti();

    // Risk integrator
    const upEl = container.querySelector("#m5-up");
    const ubEl = container.querySelector("#m5-ub");

    function updateRisk() {
      const Up = parseFloat(upEl.value);
      const Ub = parseFloat(ubEl.value);
      container.querySelector("#m5-up-val").textContent = Up >= 400 ? "400 kV (No Arrester)" : `${Up} kV`;
      container.querySelector("#m5-ub-val").textContent = `${Ub} kV`;

      // f(U) = 1.25e-5 * (400 - U) on [0, 400]
      let risk = 0;
      if (Up > Ub) {
        const hi = Math.min(Up, 400);
        const F = (u) => 1.25e-5 * (400 * u - 0.5 * u * u);
        risk = F(hi) - F(Ub);
      }

      container.querySelector("#m5-risk-kpis").innerHTML = `
        <div class="kpi">
          <div class="kpi-label">Flashover Risk R</div>
          <div class="kpi-value" style="color:${risk <= 0.005 ? "#15803d" : "#b91c1c"};">${(risk * 100).toFixed(2)}%</div>
          <div class="kpi-sub">R = ${risk.toFixed(5)}</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Target Check (R &lt; 0.5%)</div>
          <div class="kpi-value" style="color:${risk <= 0.005 ? "#15803d" : "#b45309"};">${risk <= 0.005 ? "PASS" : "TOO HIGH"}</div>
          <div class="kpi-sub">Exam 2025 target: 0.005</div>
        </div>
      `;

      const w = 600, h = 210, padL = 54, padR = 24, padT = 20, padB = 34;
      const toX = (u) => padL + (u / 420) * (w - padL - padR);
      const toY = (f) => padT + (1 - f / 0.0055) * (h - padT - padB);
      const fVal = (u) => 1.25e-5 * Math.max(0, 400 - u);

      let shadePoly = "";
      if (Up > Ub) {
        const hi = Math.min(Up, 400);
        shadePoly = `<polygon points="${toX(Ub).toFixed(1)},${toY(0).toFixed(1)} ${toX(Ub).toFixed(1)},${toY(fVal(Ub)).toFixed(1)} ${toX(hi).toFixed(1)},${toY(fVal(hi)).toFixed(1)} ${toX(hi).toFixed(1)},${toY(0).toFixed(1)}" fill="rgba(220,38,38,0.28)" stroke="#dc2626" stroke-width="1.5" />`;
      }

      container.querySelector("#m5-risk-svg").innerHTML = `
        <svg viewBox="0 0 ${w} ${h}">
          <line x1="${padL}" y1="${toY(0).toFixed(1)}" x2="${w - padR}" y2="${toY(0).toFixed(1)}" stroke="#94a3b8" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${toY(0).toFixed(1)}" stroke="#94a3b8" />
          ${shadePoly}
          <line x1="${toX(0).toFixed(1)}" y1="${toY(0.005).toFixed(1)}" x2="${toX(400).toFixed(1)}" y2="${toY(0).toFixed(1)}" stroke="#1d4ed8" stroke-width="2.6" />
          <line x1="${toX(Ub).toFixed(1)}" y1="${padT}" x2="${toX(Ub).toFixed(1)}" y2="${toY(0).toFixed(1)}" stroke="#0f766e" stroke-dasharray="4,3" stroke-width="2" />
          <text x="${(toX(Ub) + 4).toFixed(1)}" y="${padT + 12}" font-size="11" font-weight="700" fill="#0f766e">U_b = ${Ub} kV</text>
          ${Up < 400 ? `<line x1="${toX(Up).toFixed(1)}" y1="${padT}" x2="${toX(Up).toFixed(1)}" y2="${toY(0).toFixed(1)}" stroke="#b91c1c" stroke-width="2.2" /><text x="${(toX(Up) - 4).toFixed(1)}" y="${padT + 26}" text-anchor="end" font-size="11" font-weight="700" fill="#b91c1c">U_p = ${Up} kV</text>` : ""}
          <text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#475569">Overvoltage U [kV] (0 to 400 kV)</text>
          <text x="14" y="${h / 2}" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90 14 ${h / 2})">f(U) [1/kV]</text>
        </svg>
      `;
    }

    [upEl, ubEl].forEach((el) => el.addEventListener("input", updateRisk));
    updateRisk();
  }

  /* =========================================================
     MODULE 6: Capacitive Transient Voltage Distribution Lab
     ========================================================= */
  function mountM6Lab(container) {
    container.innerHTML = `
      <div class="card">
        <h2>Interactive Lab 6: Capacitive Voltage Distribution (MOV &amp; Transformer Discs)</h2>
        <p class="muted">Explore how the dimensionless parameter α·L = sqrt(C_g / C_s) forces surge voltage to pile up on the top high-voltage discs.</p>
        <div class="preset-row">
          <button class="preset-chip" id="m6-p-2024">Preset: Exam 2024 MOV (100 discs, ε_r=30)</button>
          <button class="preset-chip" id="m6-p-2025">Preset: Exam 2025 MOV (20 discs, 40 mm)</button>
          <button class="preset-chip" id="m6-p-2022">Preset: Exam 2022 MOV (100 discs, ε_r=20)</button>
        </div>
        <div class="sim-grid">
          <div class="sim-controls">
            <div class="control-row">
              <label>Number of Discs N <span id="m6-n-val">100</span></label>
              <input type="range" id="m6-n" min="10" max="150" step="5" value="100" />
            </div>
            <div class="control-row">
              <label>Disc Thickness <i>t</i><sub>disc</sub> <span id="m6-t-val">10 mm</span></label>
              <input type="range" id="m6-t" min="5" max="50" step="5" value="10" />
            </div>
            <div class="control-row">
              <label>Disc Diameter <i>d</i><sub>disc</sub> <span id="m6-d-val">80 mm</span></label>
              <input type="range" id="m6-d" min="40" max="200" step="10" value="80" />
            </div>
            <div class="control-row">
              <label>Disc Permittivity &varepsilon;<sub>r</sub> <span id="m6-er-val">30</span></label>
              <input type="range" id="m6-er" min="3" max="60" step="1" value="30" />
            </div>
            <div class="control-row">
              <label>Grounded Tank Radius <i>R</i><sub>tank</sub> <span id="m6-rt-val">300 mm</span></label>
              <input type="range" id="m6-rt" min="120" max="600" step="20" value="300" />
            </div>
            <div class="control-row">
              <label>Surge Voltage <i>U</i><sub>0</sub> <span id="m6-u0-val">1000 kV</span></label>
              <input type="range" id="m6-u0" min="200" max="2000" step="50" value="1000" />
            </div>
          </div>
          <div>
            <div class="kpi-grid" id="m6-kpis"></div>
            <div class="svg-stage" id="m6-svg"></div>
          </div>
        </div>
      </div>
    `;

    const els = ["n", "t", "d", "er", "rt", "u0"].reduce((acc, k) => {
      acc[k] = container.querySelector(`#m6-${k}`);
      return acc;
    }, {});

    function updateCap() {
      const N = parseInt(els.n.value, 10);
      const t_m = parseFloat(els.t.value) / 1000;
      const r_m = parseFloat(els.d.value) / 2000;
      const er = parseFloat(els.er.value);
      const Rt_m = Math.max(r_m * 1.4, parseFloat(els.rt.value) / 1000);
      const U0 = parseFloat(els.u0.value); // kV

      container.querySelector("#m6-n-val").textContent = N;
      container.querySelector("#m6-t-val").textContent = `${els.t.value} mm`;
      container.querySelector("#m6-d-val").textContent = `${els.d.value} mm`;
      container.querySelector("#m6-er-val").textContent = er;
      container.querySelector("#m6-rt-val").textContent = `${(Rt_m * 1000).toFixed(0)} mm`;
      container.querySelector("#m6-u0-val").textContent = `${U0} kV`;

      const L = N * t_m;
      const cg = (2 * Math.PI * EPS0) / Math.log(Rt_m / r_m); // F/m (SF6 eps_r = 1)
      const Cdisc = (er * EPS0 * Math.PI * r_m * r_m) / t_m;  // F
      const cs = Cdisc * t_m; // F*m
      const alpha = Math.sqrt(cg / cs);
      const alphaL = alpha * L;

      const uTopDisc = U0 * (1 - Math.sinh(alpha * (L - t_m)) / Math.sinh(alphaL));
      const uBotDisc = U0 * (Math.sinh(alpha * t_m) / Math.sinh(alphaL));
      const uLinear = U0 / N;
      const Emax_kVmm = (U0 * alpha * (Math.cosh(alphaL) / Math.sinh(alphaL))) / 1000;
      const Ceq_pF = (cs * alpha * (Math.cosh(alphaL) / Math.sinh(alphaL))) * 1e12;

      container.querySelector("#m6-kpis").innerHTML = `
        <div class="kpi">
          <div class="kpi-label">Non-uniformity α·L</div>
          <div class="kpi-value" style="color:#1d4ed8;">${alphaL.toFixed(2)}</div>
          <div class="kpi-sub">α = ${alpha.toFixed(2)} /m, L = ${L.toFixed(2)} m</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Top Disc Voltage</div>
          <div class="kpi-value" style="color:#b91c1c;">${uTopDisc.toFixed(1)} kV</div>
          <div class="kpi-sub">${(uTopDisc / uLinear).toFixed(1)}× linear (${uLinear.toFixed(1)} kV)</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Bottom Disc Voltage</div>
          <div class="kpi-value" style="color:#0f766e;">${uBotDisc.toFixed(2)} kV</div>
          <div class="kpi-sub">Top/Bottom = ${(uTopDisc / uBotDisc).toFixed(1)}×</div>
        </div>
        <div class="kpi">
          <div class="kpi-label">Max Field E_max</div>
          <div class="kpi-value">${Emax_kVmm.toFixed(2)} kV/mm</div>
          <div class="kpi-sub">C_eq = ${Ceq_pF.toFixed(1)} pF</div>
        </div>
      `;

      const w = 600, h = 230, padL = 54, padR = 24, padT = 20, padB = 36;
      const pts = [];
      for (let i = 0; i <= 80; i++) {
        const frac = i / 80; // x/L from 0 (ground) to 1 (HV top)
        const uFrac = Math.sinh(alphaL * frac) / Math.sinh(alphaL);
        const x = padL + frac * (w - padL - padR);
        const y = padT + (1 - uFrac) * (h - padT - padB);
        pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
      }

      container.querySelector("#m6-svg").innerHTML = `
        <svg viewBox="0 0 ${w} ${h}">
          <line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${h - padB}" stroke="#94a3b8" />
          <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${h - padB}" stroke="#94a3b8" />
          <line x1="${padL}" y1="${h - padB}" x2="${w - padR}" y2="${padT}" stroke="#94a3b8" stroke-dasharray="5,4" stroke-width="1.8" />
          <polyline fill="none" stroke="#1d4ed8" stroke-width="3" points="${pts.join(" ")}" />
          <text x="${w / 2}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#475569">Position x / L (0 = Grounded Bottom, 1 = HV Top Terminal)</text>
          <text x="14" y="${h / 2}" text-anchor="middle" font-size="11" fill="#475569" transform="rotate(-90 14 ${h / 2})">u(x) / U_0</text>
          <rect x="${padL + 12}" y="12" width="205" height="42" rx="6" fill="#f8fafc" stroke="#dde3ee" />
          <line x1="${padL + 22}" y1="26" x2="${padL + 42}" y2="26" stroke="#1d4ed8" stroke-width="3" />
          <text x="${padL + 48}" y="30" font-size="11" fill="#0f172a">Actual sinh(αx)/sinh(αL)</text>
          <line x1="${padL + 22}" y1="42" x2="${padL + 42}" y2="42" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,3" />
          <text x="${padL + 48}" y="46" font-size="11" fill="#0f172a">Ideal Linear (α·L → 0)</text>
        </svg>
      `;
    }

    Object.values(els).forEach((el) => el.addEventListener("input", updateCap));
    container.querySelector("#m6-p-2024").addEventListener("click", () => {
      els.n.value = 100; els.t.value = 10; els.d.value = 80; els.er.value = 30; els.rt.value = 300; els.u0.value = 1000; updateCap();
    });
    container.querySelector("#m6-p-2025").addEventListener("click", () => {
      els.n.value = 20; els.t.value = 40; els.d.value = 100; els.er.value = 30; els.rt.value = 300; els.u0.value = 1000; updateCap();
    });
    container.querySelector("#m6-p-2022").addEventListener("click", () => {
      els.n.value = 100; els.t.value = 10; els.d.value = 80; els.er.value = 20; els.rt.value = 300; els.u0.value = 1000; updateCap();
    });
    updateCap();
  }

  return {
    mountLab(moduleId, container) {
      if (moduleId === "m1") mountM1Lab(container);
      else if (moduleId === "m2") mountM2Lab(container);
      else if (moduleId === "m3") mountM3Lab(container);
      else if (moduleId === "m4") mountM4Lab(container);
      else if (moduleId === "m5") mountM5Lab(container);
      else if (moduleId === "m6") mountM6Lab(container);
    }
  };
})();
