/* ==========================================================================
   Clean Technical SVG Diagrams for A-Level Physics Pretest 1
   Faithfully recreated for all 19 figure-based problems in A-Level Pretest 1
   ========================================================================== */

window.DIAGRAMS = {
  4: `
    <svg viewBox="0 0 340 220" width="320" role="img" aria-label="แผนภาพข้อ 4 เชือกแขวนวัตถุถูกดึงที่จุดกึ่งกลาง">
      <defs>
        <marker id="arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#1b5e5b"/>
        </marker>
      </defs>
      <line x1="70" y1="22" x2="210" y2="22" stroke="#1b242c" stroke-width="3"/>
      <!-- Dimension 20 cm -->
      <line x1="95" y1="26" x2="95" y2="178" stroke="#52606d" stroke-width="1.4" marker-start="url(#arr4)" marker-end="url(#arr4)"/>
      <text x="48" y="106" font-size="13" fill="#1b242c" font-weight="600">20 cm</text>
      <!-- Original dashed line and ball -->
      <line x1="135" y1="22" x2="135" y2="174" stroke="#768491" stroke-width="1.6" stroke-dasharray="5,4"/>
      <circle cx="135" cy="188" r="14" fill="#fffdf9" stroke="#768491" stroke-width="1.8" stroke-dasharray="4,3"/>
      <!-- Pulled rope -->
      <line x1="135" y1="22" x2="195" y2="102" stroke="#1b5e5b" stroke-width="2.4"/>
      <line x1="195" y1="102" x2="195" y2="168" stroke="#1b5e5b" stroke-width="2.4"/>
      <circle cx="195" cy="182" r="14" fill="#eaf4f2" stroke="#1b5e5b" stroke-width="2.2"/>
      <!-- Force F -->
      <line x1="195" y1="102" x2="270" y2="102" stroke="#c88a2e" stroke-width="2.4" marker-end="url(#arr4)"/>
      <text x="278" y="107" font-size="16" font-weight="700" font-style="italic" fill="#a66c1a">F</text>
      <text x="172" y="58" font-size="16" font-weight="700" font-style="italic" fill="#1b5e5b">T</text>
      <!-- Dimension 6 cm -->
      <line x1="137" y1="136" x2="193" y2="136" stroke="#52606d" stroke-width="1.4" marker-start="url(#arr4)" marker-end="url(#arr4)"/>
      <text x="165" y="154" text-anchor="middle" font-size="13" fill="#1b242c" font-weight="600">6 cm</text>
    </svg>
  `,

  5: `
    <svg viewBox="0 0 220 190" width="200" role="img" aria-label="แผนภาพข้อ 5 มวลติดสปริงแนวดิ่ง">
      <line x1="65" y1="22" x2="155" y2="22" stroke="#1b242c" stroke-width="3"/>
      <path d="M75,22 L85,12 M92,22 L102,12 M109,22 L119,12 M126,22 L136,12 M143,22 L153,12" stroke="#768491" stroke-width="1.4"/>
      <!-- Spring -->
      <path d="M110,22 L110,36 L94,44 L126,56 L94,68 L126,80 L94,92 L126,104 L110,112 L110,122" fill="none" stroke="#1b5e5b" stroke-width="2.3" stroke-linejoin="round"/>
      <text x="136" y="76" font-size="16" font-weight="700" font-style="italic" fill="#1b5e5b">k</text>
      <!-- Mass M -->
      <rect x="84" y="122" width="52" height="44" rx="4" fill="#fdf4e3" stroke="#1b242c" stroke-width="2.2"/>
      <text x="110" y="150" text-anchor="middle" font-size="18" font-weight="700" fill="#1b242c">M</text>
    </svg>
  `,

  6: `
    <svg viewBox="0 0 380 210" width="360" role="img" aria-label="กราฟข้อ 6 แรงกับเวลาที่ลูกเทนนิสกระทบกำแพง">
      <defs>
        <marker id="arr6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="#1b242c"/>
        </marker>
      </defs>
      <!-- Axes -->
      <line x1="62" y1="168" x2="310" y2="168" stroke="#1b242c" stroke-width="2" marker-end="url(#arr6)"/>
      <line x1="62" y1="168" x2="62" y2="28" stroke="#1b242c" stroke-width="2" marker-end="url(#arr6)"/>
      <!-- Shaded triangle -->
      <polygon points="62,168 166,68 270,168" fill="rgba(27,94,91,0.14)" stroke="#1b5e5b" stroke-width="2.4"/>
      <!-- Dashed guides -->
      <line x1="62" y1="68" x2="166" y2="68" stroke="#768491" stroke-width="1.3" stroke-dasharray="4,4"/>
      <line x1="166" y1="68" x2="166" y2="168" stroke="#768491" stroke-width="1.3" stroke-dasharray="4,4"/>
      <!-- Labels -->
      <text x="62" y="18" text-anchor="middle" font-size="14" font-weight="700" fill="#1b242c">F (N)</text>
      <text x="320" y="173" font-size="14" font-weight="700" fill="#1b242c">t (10⁻³ s)</text>
      <text x="54" y="73" text-anchor="end" font-size="13" font-weight="600" fill="#1b242c">1,000</text>
      <text x="166" y="188" text-anchor="middle" font-size="13" font-weight="600" fill="#1b242c">10</text>
      <text x="270" y="188" text-anchor="middle" font-size="13" font-weight="600" fill="#1b242c">20</text>
    </svg>
  `,

  7: `
    <svg viewBox="0 0 320 215" width="300" role="img" aria-label="แผนภาพข้อ 7 ลูกตุ้มปล่อยจากมุม 90 องศาถึงมุม 30 องศา">
      <line x1="75" y1="28" x2="230" y2="28" stroke="#1b242c" stroke-width="2.5"/>
      <!-- Dashed vertical -->
      <line x1="115" y1="28" x2="115" y2="188" stroke="#768491" stroke-width="1.5" stroke-dasharray="5,4"/>
      <!-- Dashed initial horizontal string & ball -->
      <line x1="115" y1="28" x2="245" y2="28" stroke="#768491" stroke-width="1.6" stroke-dasharray="5,4"/>
      <circle cx="255" cy="28" r="13" fill="#fffdf9" stroke="#768491" stroke-width="1.8" stroke-dasharray="4,3"/>
      <!-- Arc path -->
      <path d="M255,41 A140,140 0 0,1 193,154" fill="none" stroke="#c88a2e" stroke-width="1.5" stroke-dasharray="4,4"/>
      <!-- Angle 30 deg -->
      <path d="M115,90 A62,62 0 0,0 146,82" fill="none" stroke="#1b5e5b" stroke-width="1.8"/>
      <text x="122" y="108" font-size="13" font-weight="700" fill="#1b5e5b">30°</text>
      <!-- String at 30 deg -->
      <line x1="115" y1="28" x2="185" y2="152" stroke="#1b5e5b" stroke-width="2.5"/>
      <text x="162" y="88" font-size="16" font-weight="700" font-style="italic" fill="#1b242c">l</text>
      <circle cx="192" cy="164" r="14" fill="#eaf4f2" stroke="#1b5e5b" stroke-width="2.2"/>
    </svg>
  `,

  8: `
    <svg viewBox="0 0 420 220" width="400" role="img" aria-label="แผนภาพข้อ 8 เครื่องบินปล่อยเวชภัณฑ์ที่จุด A และกางร่มที่จุด B">
      <defs>
        <marker id="arr8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#1b5e5b"/>
        </marker>
      </defs>
      <!-- Ground -->
      <line x1="75" y1="196" x2="395" y2="196" stroke="#1b242c" stroke-width="2.5"/>
      <!-- Height 888 m -->
      <line x1="88" y1="44" x2="88" y2="192" stroke="#52606d" stroke-width="1.5" marker-start="url(#arr8)" marker-end="url(#arr8)"/>
      <text x="80" y="122" text-anchor="end" font-size="13" font-weight="700" fill="#1b242c">888 m</text>
      <!-- Plane icon at A -->
      <path d="M96,42 L134,42 L144,46 L134,50 L96,50 L102,46 Z M112,42 L120,26 L128,42 M112,50 L120,64 L128,50" fill="#eaf4f2" stroke="#1b5e5b" stroke-width="1.8" stroke-linejoin="round"/>
      <text x="150" y="52" font-size="14" font-weight="700" fill="#1b5e5b">A</text>
      <!-- Parabolic path A -> B -->
      <path d="M148,46 Q218,48 256,88" fill="none" stroke="#c88a2e" stroke-width="2" stroke-dasharray="6,4" marker-end="url(#arr8)"/>
      <text x="272" y="88" font-size="14" font-weight="700" fill="#a66c1a">B</text>
      <!-- Parachute & crate -->
      <path d="M244,112 A18,16 0 0,1 280,112 Z" fill="#fdf4e3" stroke="#a66c1a" stroke-width="1.8"/>
      <line x1="248" y1="112" x2="256" y2="132" stroke="#52606d" stroke-width="1.2"/>
      <line x1="262" y1="112" x2="262" y2="132" stroke="#52606d" stroke-width="1.2"/>
      <line x1="276" y1="112" x2="268" y2="132" stroke="#52606d" stroke-width="1.2"/>
      <rect x="250" y="132" width="24" height="20" rx="3" fill="#eaf4f2" stroke="#1b5e5b" stroke-width="1.8"/>
      <line x1="262" y1="156" x2="262" y2="190" stroke="#1b5e5b" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#arr8)"/>
    </svg>
  `,

  9: `
    <svg viewBox="0 0 470 235" width="460" role="img" aria-label="แผนภาพข้อ 9 คลื่นดลในเส้นเชือกปลายอิสระที่เวลา 0 และ 5 วินาที">
      <!-- Free-end pole at x=10 -->
      <line x1="400" y1="30" x2="400" y2="215" stroke="#1b242c" stroke-width="3.2"/>
      <text x="400" y="20" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5e5b">ปลายอิสระ</text>

      <!-- Plot ก (t = 0 s) -->
      <text x="16" y="72" font-size="13" font-weight="700" fill="#1b242c">ภาพ ก</text>
      <text x="16" y="92" font-size="12" fill="#52606d">t = 0 s</text>
      <line x1="80" y1="78" x2="400" y2="78" stroke="#1b242c" stroke-width="1.8"/>
      <text x="412" y="82" font-size="12" font-weight="600" fill="#1b242c">x (m)</text>
      <!-- Pulse [0..2]: crest [0..1], trough [1..2] (32px per meter) -->
      <path d="M80,78 Q96,30 112,78 Q128,126 144,78" fill="none" stroke="#2563eb" stroke-width="2.4"/>
      <!-- Scale numbers -->
      <g font-size="11" fill="#4a5966" text-anchor="middle">
        <text x="80" y="96">0</text><text x="112" y="96">1</text><text x="144" y="96">2</text>
        <text x="176" y="96">3</text><text x="208" y="96">4</text><text x="240" y="96">5</text>
        <text x="272" y="96">6</text><text x="304" y="96">7</text><text x="336" y="96">8</text>
        <text x="368" y="96">9</text><text x="396" y="96">10</text>
      </g>

      <!-- Plot ข (t = 5 s) -->
      <text x="16" y="164" font-size="13" font-weight="700" fill="#1b242c">ภาพ ข</text>
      <text x="16" y="184" font-size="12" fill="#52606d">t = 5 s</text>
      <line x1="80" y1="170" x2="400" y2="170" stroke="#1b242c" stroke-width="1.8"/>
      <text x="412" y="174" font-size="12" font-weight="600" fill="#1b242c">x (m)</text>
      <!-- Pulse 2 at [0..2] -->
      <path d="M80,170 Q96,122 112,170 Q128,218 144,170" fill="none" stroke="#2563eb" stroke-width="2.4"/>
      <!-- Pulse 1 at [5..7] -->
      <path d="M240,170 Q256,122 272,170 Q288,218 304,170" fill="none" stroke="#1b5e5b" stroke-width="2.4"/>
      <g font-size="11" fill="#4a5966" text-anchor="middle">
        <text x="80" y="188">0</text><text x="112" y="188">1</text><text x="144" y="188">2</text>
        <text x="176" y="188">3</text><text x="208" y="188">4</text><text x="240" y="188">5</text>
        <text x="272" y="188">6</text><text x="304" y="188">7</text><text x="336" y="188">8</text>
        <text x="368" y="188">9</text><text x="396" y="188">10</text>
      </g>
    </svg>
  `,

  10: `
    <svg viewBox="0 0 380 235" width="360" role="img" aria-label="แผนภาพข้อ 10 แสงผ่านปริซึมมุมยอดอัลฟาสะท้อนกลับหมดพอดี">
      <defs>
        <marker id="arr10" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="#c88a2e"/>
        </marker>
      </defs>
      <!-- Prism -->
      <polygon points="150,24 150,152 292,152" fill="rgba(234,244,242,0.65)" stroke="#1b242c" stroke-width="2.2"/>
      <!-- Right angle symbol -->
      <polyline points="150,140 162,140 162,152" fill="none" stroke="#1b242c" stroke-width="1.5"/>
      <!-- Apex angle alpha -->
      <path d="M150,64 A40,40 0 0,0 180,51" fill="none" stroke="#1b5e5b" stroke-width="1.6"/>
      <text x="157" y="54" font-size="16" font-weight="700" font-style="italic" fill="#1b5e5b">α</text>
      <!-- Incoming ray -->
      <line x1="48" y1="80" x2="212" y2="80" stroke="#c88a2e" stroke-width="2.2" marker-end="url(#arr10)"/>
      <!-- Normal to hypotenuse -->
      <line x1="184" y1="106" x2="234" y2="62" stroke="#768491" stroke-width="1.3" stroke-dasharray="4,3"/>
      <text x="234" y="84" font-size="12" font-weight="600" fill="#1b5e5b">สะท้อนกลับหมดพอดี</text>
      <!-- Reflected ray to base -->
      <line x1="212" y1="80" x2="196" y2="152" stroke="#c88a2e" stroke-width="2.2" marker-end="url(#arr10)"/>
      <!-- Dashed base extension -->
      <line x1="56" y1="152" x2="150" y2="152" stroke="#768491" stroke-width="1.4" stroke-dasharray="4,4"/>
      <!-- Refracted exiting ray -->
      <line x1="196" y1="152" x2="112" y2="216" stroke="#c88a2e" stroke-width="2.2" marker-end="url(#arr10)"/>
      <!-- Angle theta -->
      <path d="M120,152 A76,76 0 0,0 138,196" fill="none" stroke="#1b5e5b" stroke-width="1.8"/>
      <text x="136" y="177" font-size="16" font-weight="700" font-style="italic" fill="#1b5e5b">θ</text>
    </svg>
  `,

  11: `
    <svg viewBox="0 0 420 245" width="400" role="img" aria-label="กราฟข้อ 11 ขีดเริ่มเปลี่ยนของการได้ยินที่ความถี่ต่างๆ">
      <!-- Grid box -->
      <rect x="70" y="24" width="310" height="168" fill="#fffdf9" stroke="#1b242c" stroke-width="1.6"/>
      <!-- Horizontal grid lines: 50,40,30,20,10,0,-10 (28px per 10 dB) -->
      <g stroke="#e5dccd" stroke-width="1">
        <line x1="70" y1="52" x2="380" y2="52"/>
        <line x1="70" y1="80" x2="380" y2="80"/>
        <line x1="70" y1="108" x2="380" y2="108"/>
        <line x1="70" y1="136" x2="380" y2="136"/>
        <line x1="70" y1="164" x2="380" y2="164"/>
      </g>
      <!-- Vertical log-ish grid lines: 100, 400, 1000, 2000, 4000, 10000 -->
      <g stroke="#e5dccd" stroke-width="1">
        <line x1="145" y1="24" x2="145" y2="192"/>
        <line x1="215" y1="24" x2="215" y2="192"/>
        <line x1="275" y1="24" x2="275" y2="192"/>
        <line x1="330" y1="24" x2="330" y2="192"/>
      </g>
      <!-- Threshold curve -->
      <path d="M70,52 C100,82 125,98 145,108 C170,132 192,158 215,164 C242,167 258,162 275,161 C300,164 316,178 338,175 C362,171 372,156 380,140" fill="none" stroke="#1b5e5b" stroke-width="2.6"/>
      <!-- Highlight point at (400 Hz, 20 dB) -->
      <circle cx="145" cy="108" r="4.5" fill="#c88a2e"/>
      <text x="115" y="182" font-size="11.5" font-weight="600" fill="#1b5e5b">ขีดเริ่มเปลี่ยนของการได้ยิน</text>
      <!-- Y labels -->
      <g font-size="11" fill="#4a5966" text-anchor="end">
        <text x="63" y="28">50</text><text x="63" y="56">40</text><text x="63" y="84">30</text>
        <text x="63" y="112">20</text><text x="63" y="140">10</text><text x="63" y="168">0</text>
        <text x="63" y="196">-10</text>
      </g>
      <!-- X labels -->
      <g font-size="11" fill="#4a5966" text-anchor="middle">
        <text x="70" y="210">100</text><text x="145" y="210">400</text><text x="215" y="210">1,000</text>
        <text x="275" y="210">2,000</text><text x="330" y="210">4,000</text><text x="380" y="210">10,000</text>
      </g>
      <text x="225" y="232" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b242c">ความถี่ (Hz)</text>
      <text x="22" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="#1b242c" transform="rotate(-90 22 112)">ระดับเสียง (dB)</text>
    </svg>
  `,

  13: `
    <svg viewBox="0 0 400 200" width="380" role="img" aria-label="แผนภาพข้อ 13 วัตถุ กระจกเงาราบ และกระจกเงานูน">
      <defs>
        <marker id="arr13" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#1b242c"/>
        </marker>
      </defs>
      <!-- Dimension D and d -->
      <line x1="65" y1="24" x2="205" y2="24" stroke="#1b242c" stroke-width="1.5" marker-start="url(#arr13)" marker-end="url(#arr13)"/>
      <text x="135" y="16" text-anchor="middle" font-size="15" font-weight="700" font-style="italic" fill="#1b242c">D</text>
      <line x1="208" y1="24" x2="296" y2="24" stroke="#1b242c" stroke-width="1.5" marker-start="url(#arr13)" marker-end="url(#arr13)"/>
      <text x="252" y="16" text-anchor="middle" font-size="15" font-weight="700" font-style="italic" fill="#1b242c">d</text>
      <line x1="298" y1="24" x2="298" y2="112" stroke="#768491" stroke-width="1.3" stroke-dasharray="4,4"/>
      <!-- Principal axis -->
      <line x1="40" y1="112" x2="360" y2="112" stroke="#1b242c" stroke-width="1.6"/>
      <!-- Object pin -->
      <line x1="65" y1="112" x2="65" y2="66" stroke="#c88a2e" stroke-width="2.4"/>
      <circle cx="65" cy="62" r="4.5" fill="#fdf4e3" stroke="#c88a2e" stroke-width="2"/>
      <!-- Plane mirror -->
      <line x1="206" y1="42" x2="206" y2="182" stroke="#1b5e5b" stroke-width="2.8"/>
      <path d="M206,52 L215,60 M206,72 L215,80 M206,92 L215,100 M206,112 L215,120 M206,132 L215,140 M206,152 L215,160 M206,170 L215,178" stroke="#1b5e5b" stroke-width="1.4"/>
      <!-- Convex mirror -->
      <path d="M336,42 Q262,112 336,182" fill="none" stroke="#1b242c" stroke-width="2.8"/>
      <path d="M326,54 L336,60 M312,72 L322,76 M302,92 L312,94 M300,112 L310,112 M302,132 L312,130 M312,152 L322,148 M326,170 L336,164" stroke="#768491" stroke-width="1.4"/>
    </svg>
  `,

  15: `
    <svg viewBox="0 0 320 185" width="300" role="img" aria-label="แผนภาพข้อ 15 วงแหวนอะลูมิเนียมถูกดึงขึ้นจากผิวน้ำ">
      <defs>
        <marker id="arr15" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="#1b5e5b"/>
        </marker>
      </defs>
      <!-- Water surface -->
      <ellipse cx="160" cy="140" rx="115" ry="20" fill="#dbeafe" stroke="#1b5e5b" stroke-width="1.6"/>
      <!-- Aluminum ring -->
      <ellipse cx="160" cy="136" rx="34" ry="8" fill="none" stroke="#1b242c" stroke-width="3"/>
      <!-- Strings -->
      <line x1="160" y1="62" x2="128" y2="134" stroke="#4a5966" stroke-width="1.5"/>
      <line x1="160" y1="62" x2="146" y2="141" stroke="#4a5966" stroke-width="1.5"/>
      <line x1="160" y1="62" x2="174" y2="141" stroke="#4a5966" stroke-width="1.5"/>
      <line x1="160" y1="62" x2="192" y2="134" stroke="#4a5966" stroke-width="1.5"/>
      <!-- Upward Force Fs -->
      <line x1="160" y1="64" x2="160" y2="24" stroke="#1b5e5b" stroke-width="2.6" marker-end="url(#arr15)"/>
      <text x="172" y="34" font-size="16" font-weight="700" font-style="italic" fill="#1b5e5b">Fₛ</text>
    </svg>
  `,

  16: `
    <svg viewBox="0 0 340 190" width="320" role="img" aria-label="แผนภาพข้อ 16 อนุภาคแอลฟาเคลื่อนที่เข้าสู่สนามไฟฟ้าสม่ำเสมอ">
      <defs>
        <marker id="arr16" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#1b5e5b"/>
        </marker>
      </defs>
      <!-- Plates -->
      <line x1="138" y1="24" x2="138" y2="82" stroke="#94a3b8" stroke-width="5"/>
      <line x1="138" y1="102" x2="138" y2="156" stroke="#94a3b8" stroke-width="5"/>
      <line x1="246" y1="24" x2="246" y2="82" stroke="#94a3b8" stroke-width="5"/>
      <line x1="246" y1="102" x2="246" y2="156" stroke="#94a3b8" stroke-width="5"/>
      <!-- Field arrows E pointing LEFT -->
      <text x="192" y="28" text-anchor="middle" font-size="15" font-weight="700" font-style="italic" fill="#1b5e5b">E</text>
      <g stroke="#1b5e5b" stroke-width="1.8" marker-end="url(#arr16)">
        <line x1="234" y1="42" x2="152" y2="42"/>
        <line x1="234" y1="68" x2="152" y2="68"/>
        <line x1="234" y1="112" x2="152" y2="112"/>
        <line x1="234" y1="138" x2="152" y2="138"/>
      </g>
      <!-- Alpha particle & path -->
      <line x1="110" y1="92" x2="275" y2="92" stroke="#768491" stroke-width="1.4" stroke-dasharray="5,4"/>
      <circle cx="72" cy="92" r="9" fill="#fdf4e3" stroke="#a66c1a" stroke-width="2"/>
      <line x1="86" y1="92" x2="114" y2="92" stroke="#a66c1a" stroke-width="2.2" marker-end="url(#arr16)"/>
      <!-- Distance x -->
      <line x1="140" y1="170" x2="244" y2="170" stroke="#1b242c" stroke-width="1.5" marker-start="url(#arr16)" marker-end="url(#arr16)"/>
      <text x="192" y="186" text-anchor="middle" font-size="15" font-weight="700" font-style="italic" fill="#1b242c">x</text>
    </svg>
  `,

  17: `
    <svg viewBox="0 0 430 220" width="410" role="img" aria-label="วงจรข้อ 17 วงจรตัวเก็บประจุแบบขั้นบันได">
      <!-- Top rail with 3 series C -->
      <line x1="65" y1="44" x2="108" y2="44" stroke="#1b242c" stroke-width="2"/>
      <!-- C1 -->
      <line x1="108" y1="28" x2="108" y2="60" stroke="#1b5e5b" stroke-width="2.5"/>
      <line x1="118" y1="28" x2="118" y2="60" stroke="#1b5e5b" stroke-width="2.5"/>
      <text x="113" y="20" text-anchor="middle" font-size="14" font-weight="700" font-style="italic">C</text>

      <line x1="118" y1="44" x2="200" y2="44" stroke="#1b242c" stroke-width="2"/>
      <!-- C2 -->
      <line x1="200" y1="28" x2="200" y2="60" stroke="#1b5e5b" stroke-width="2.5"/>
      <line x1="210" y1="28" x2="210" y2="60" stroke="#1b5e5b" stroke-width="2.5"/>
      <text x="205" y="20" text-anchor="middle" font-size="14" font-weight="700" font-style="italic">C</text>

      <line x1="210" y1="44" x2="292" y2="44" stroke="#1b242c" stroke-width="2"/>
      <!-- C3 -->
      <line x1="292" y1="28" x2="292" y2="60" stroke="#1b5e5b" stroke-width="2.5"/>
      <line x1="302" y1="28" x2="302" y2="60" stroke="#1b5e5b" stroke-width="2.5"/>
      <text x="297" y="20" text-anchor="middle" font-size="14" font-weight="700" font-style="italic">C</text>

      <line x1="302" y1="44" x2="345" y2="44" stroke="#1b242c" stroke-width="2"/>
      <circle cx="345" cy="44" r="3.5" fill="#c88a2e"/>
      <text x="358" y="49" font-size="15" font-weight="700" font-style="italic" fill="#a66c1a">A</text>

      <!-- Battery left -->
      <line x1="65" y1="44" x2="65" y2="104" stroke="#1b242c" stroke-width="2"/>
      <line x1="50" y1="104" x2="80" y2="104" stroke="#1b242c" stroke-width="2.2"/>
      <line x1="57" y1="113" x2="73" y2="113" stroke="#1b242c" stroke-width="3.2"/>
      <line x1="65" y1="113" x2="65" y2="176" stroke="#1b242c" stroke-width="2"/>
      <text x="40" y="114" text-anchor="end" font-size="16" font-weight="700" font-style="italic">ε</text>

      <!-- Ground symbol -->
      <line x1="65" y1="176" x2="65" y2="192" stroke="#1b242c" stroke-width="2"/>
      <line x1="51" y1="192" x2="79" y2="192" stroke="#1b242c" stroke-width="2"/>
      <line x1="56" y1="198" x2="74" y2="198" stroke="#1b242c" stroke-width="1.8"/>
      <line x1="61" y1="204" x2="69" y2="204" stroke="#1b242c" stroke-width="1.6"/>

      <!-- Bottom rail -->
      <line x1="65" y1="176" x2="345" y2="176" stroke="#1b242c" stroke-width="2"/>
      <circle cx="345" cy="176" r="3.5" fill="#c88a2e"/>
      <text x="358" y="182" font-size="15" font-weight="700" font-style="italic" fill="#a66c1a">B</text>

      <!-- Vertical C/2 #1 -->
      <line x1="158" y1="44" x2="158" y2="104" stroke="#1b242c" stroke-width="2"/>
      <line x1="142" y1="104" x2="174" y2="104" stroke="#1b5e5b" stroke-width="2.5"/>
      <line x1="142" y1="114" x2="174" y2="114" stroke="#1b5e5b" stroke-width="2.5"/>
      <line x1="158" y1="114" x2="158" y2="176" stroke="#1b242c" stroke-width="2"/>
      <text x="128" y="106" text-anchor="middle" font-size="13" font-weight="700">C</text>
      <line x1="121" y1="111" x2="135" y2="111" stroke="#1b242c" stroke-width="1.4"/>
      <text x="128" y="125" text-anchor="middle" font-size="13" font-weight="700">2</text>

      <!-- Vertical C/2 #2 -->
      <line x1="252" y1="44" x2="252" y2="104" stroke="#1b242c" stroke-width="2"/>
      <line x1="236" y1="104" x2="268" y2="104" stroke="#1b5e5b" stroke-width="2.5"/>
      <line x1="236" y1="114" x2="268" y2="114" stroke="#1b5e5b" stroke-width="2.5"/>
      <line x1="252" y1="114" x2="252" y2="176" stroke="#1b242c" stroke-width="2"/>
      <text x="222" y="106" text-anchor="middle" font-size="13" font-weight="700">C</text>
      <line x1="215" y1="111" x2="229" y2="111" stroke="#1b242c" stroke-width="1.4"/>
      <text x="222" y="125" text-anchor="middle" font-size="13" font-weight="700">2</text>

      <!-- Vertical C right -->
      <line x1="345" y1="44" x2="345" y2="104" stroke="#1b242c" stroke-width="2"/>
      <line x1="329" y1="104" x2="361" y2="104" stroke="#1b5e5b" stroke-width="2.5"/>
      <line x1="329" y1="114" x2="361" y2="114" stroke="#1b5e5b" stroke-width="2.5"/>
      <line x1="345" y1="114" x2="345" y2="176" stroke="#1b242c" stroke-width="2"/>
      <text x="378" y="114" font-size="15" font-weight="700" font-style="italic">C</text>
    </svg>
  `,

  18: `
    <svg viewBox="0 0 340 205" width="320" role="img" aria-label="วงจรข้อ 18 หลอดไฟ 3 หลอดต่อกับแหล่งจ่าย 12 โวลต์">
      <!-- Outer wires -->
      <polyline points="152,164 62,164 62,92 106,92" fill="none" stroke="#1b242c" stroke-width="2"/>
      <line x1="142" y1="92" x2="170" y2="92" stroke="#1b242c" stroke-width="2"/>
      <!-- Parallel branch -->
      <polyline points="170,92 170,56 196,56" fill="none" stroke="#1b242c" stroke-width="2"/>
      <polyline points="232,56 266,56 266,126 232,126" fill="none" stroke="#1b242c" stroke-width="2"/>
      <polyline points="170,92 170,126 196,126" fill="none" stroke="#1b242c" stroke-width="2"/>
      <polyline points="266,92 292,92 292,164 168,164" fill="none" stroke="#1b242c" stroke-width="2"/>

      <!-- Bulb P1 -->
      <circle cx="124" cy="92" r="18" fill="#fdf4e3" stroke="#1b5e5b" stroke-width="2"/>
      <path d="M110,92 L116,84 L122,100 L128,84 L134,92" fill="none" stroke="#a66c1a" stroke-width="1.8"/>
      <text x="124" y="64" text-anchor="middle" font-size="14" font-weight="700">P₁</text>

      <!-- Bulb P2 -->
      <circle cx="214" cy="56" r="18" fill="#fdf4e3" stroke="#1b5e5b" stroke-width="2"/>
      <path d="M200,56 L206,48 L212,64 L218,48 L224,56" fill="none" stroke="#a66c1a" stroke-width="1.8"/>
      <text x="214" y="30" text-anchor="middle" font-size="14" font-weight="700">P₂</text>

      <!-- Bulb P3 -->
      <circle cx="214" cy="126" r="18" fill="#fdf4e3" stroke="#1b5e5b" stroke-width="2"/>
      <path d="M200,126 L206,118 L212,134 L218,118 L224,126" fill="none" stroke="#a66c1a" stroke-width="1.8"/>
      <text x="214" y="102" text-anchor="middle" font-size="14" font-weight="700">P₃</text>

      <!-- Battery 12 V -->
      <line x1="152" y1="146" x2="152" y2="182" stroke="#1b242c" stroke-width="2.2"/>
      <line x1="166" y1="154" x2="166" y2="174" stroke="#1b242c" stroke-width="3.4"/>
      <text x="160" y="198" text-anchor="middle" font-size="13" font-weight="700" fill="#1b5e5b">12 V</text>
    </svg>
  `,

  19: `
    <svg viewBox="0 0 420 205" width="400" role="img" aria-label="กราฟข้อ 19 กระแสและความต่างศักย์ไฟฟ้ากระแสสลับ">
      <defs>
        <marker id="arr19" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="#1b242c"/>
        </marker>
      </defs>
      <!-- Axes -->
      <line x1="56" y1="108" x2="368" y2="108" stroke="#1b242c" stroke-width="1.8" marker-end="url(#arr19)"/>
      <line x1="56" y1="186" x2="56" y2="28" stroke="#1b242c" stroke-width="1.8" marker-end="url(#arr19)"/>
      <text x="56" y="18" text-anchor="middle" font-size="12.5" font-weight="700">i (A), v (V)</text>
      <text x="378" y="112" font-size="13" font-weight="700">t (s)</text>
      <text x="48" y="54" text-anchor="end" font-size="12" font-weight="600">10</text>
      <text x="48" y="82" text-anchor="end" font-size="12" font-weight="600">5</text>

      <!-- Voltage v(V) dashed sine amplitude 58px -->
      <path d="M56,108 Q81,12 106,108 T156,108 T206,108 T256,108 T306,108 T356,108" fill="none" stroke="#c88a2e" stroke-width="2.2" stroke-dasharray="6,4"/>
      <!-- Current i(A) solid sine amplitude 29px -->
      <path d="M56,108 Q81,60 106,108 T156,108 T206,108 T256,108 T306,108 T356,108" fill="none" stroke="#1b5e5b" stroke-width="2.4"/>

      <!-- Legend -->
      <line x1="276" y1="22" x2="314" y2="22" stroke="#1b5e5b" stroke-width="2.4"/>
      <text x="322" y="26" font-size="12" font-weight="600">i (A)</text>
      <line x1="276" y1="40" x2="314" y2="40" stroke="#c88a2e" stroke-width="2.2" stroke-dasharray="5,3"/>
      <text x="322" y="44" font-size="12" font-weight="600">v (V)</text>
    </svg>
  `,

  20: `
    <svg viewBox="0 0 340 215" width="320" role="img" aria-label="แผนภาพข้อ 20 อนุภาค A B C เคลื่อนที่ในสนามแม่เหล็กพุ่งเข้า">
      <defs>
        <marker id="arr20" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="#1b5e5b"/>
        </marker>
      </defs>
      <rect x="42" y="18" width="256" height="178" fill="#faf7f2" stroke="#1b242c" stroke-width="1.6" stroke-dasharray="6,4"/>
      <!-- X magnetic field markers -->
      <g font-size="18" fill="#768491" text-anchor="middle" font-family="monospace">
        <text x="72" y="46">×</text><text x="148" y="46">×</text><text x="224" y="46">×</text><text x="276" y="46">×</text>
        <text x="72" y="112">×</text><text x="148" y="112">×</text><text x="224" y="112">×</text><text x="276" y="112">×</text>
        <text x="72" y="178">×</text><text x="148" y="178">×</text><text x="224" y="178">×</text><text x="276" y="178">×</text>
      </g>
      <text x="224" y="158" text-anchor="middle" font-size="15" font-weight="700" fill="#1b242c">B⃗</text>
      <!-- Path A -->
      <line x1="102" y1="186" x2="102" y2="48" stroke="#1b5e5b" stroke-width="2.4" marker-end="url(#arr20)"/>
      <text x="102" y="38" text-anchor="middle" font-size="15" font-weight="700" font-style="italic" fill="#1b5e5b">A</text>
      <!-- Path B (larger radius) -->
      <path d="M102,186 Q106,90 212,58" fill="none" stroke="#2563eb" stroke-width="2.4" marker-end="url(#arr20)"/>
      <text x="224" y="58" font-size="15" font-weight="700" font-style="italic" fill="#2563eb">B</text>
      <!-- Path C (smaller radius) -->
      <path d="M102,186 Q110,122 206,112" fill="none" stroke="#c88a2e" stroke-width="2.4" marker-end="url(#arr20)"/>
      <text x="216" y="117" font-size="15" font-weight="700" font-style="italic" fill="#a66c1a">C</text>
    </svg>
  `,

  21: `
    <svg viewBox="0 0 360 190" width="340" role="img" aria-label="แผนภาพข้อ 21 น้ำพุ่งออกจากรูที่ก้นถังทำมุมทีต้ากับแนวดิ่ง">
      <defs>
        <marker id="arr21" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#1b5e5b"/>
        </marker>
      </defs>
      <!-- Tank body -->
      <rect x="80" y="54" width="166" height="106" fill="#eaf4f2" stroke="none"/>
      <ellipse cx="163" cy="54" rx="83" ry="16" fill="#d1ece8" stroke="#1b242c" stroke-width="2"/>
      <line x1="80" y1="54" x2="80" y2="160" stroke="#1b242c" stroke-width="2"/>
      <line x1="246" y1="54" x2="246" y2="160" stroke="#1b242c" stroke-width="2"/>
      <line x1="80" y1="160" x2="246" y2="160" stroke="#1b242c" stroke-width="2"/>
      <!-- Height h -->
      <line x1="62" y1="58" x2="62" y2="156" stroke="#1b242c" stroke-width="1.5" marker-start="url(#arr21)" marker-end="url(#arr21)"/>
      <text x="48" y="112" font-size="16" font-weight="700" font-style="italic">h</text>
      <!-- Water jet at angle theta from vertical -->
      <line x1="246" y1="156" x2="310" y2="112" stroke="#2563eb" stroke-width="2.6" marker-end="url(#arr21)"/>
      <!-- Angle arc -->
      <path d="M246,102 A54,54 0 0,1 278,134" fill="none" stroke="#c88a2e" stroke-width="1.8"/>
      <text x="256" y="128" font-size="15" font-weight="700" font-style="italic" fill="#a66c1a">θ</text>
      <!-- Gravity g -->
      <text x="276" y="40" font-size="14" font-weight="700" font-style="italic">g</text>
      <line x1="292" y1="24" x2="292" y2="48" stroke="#1b242c" stroke-width="1.8" marker-end="url(#arr21)"/>
    </svg>
  `,

  22: `
    <svg viewBox="0 0 430 225" width="410" role="img" aria-label="กราฟข้อ 22 อุณหภูมิกับเวลาเมื่อให้ความร้อนในอัตราคงตัว">
      <defs>
        <marker id="arr22" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M0,1 L10,5 L0,9 z" fill="#1b242c"/>
        </marker>
      </defs>
      <!-- Axes -->
      <line x1="62" y1="184" x2="365" y2="184" stroke="#1b242c" stroke-width="2" marker-end="url(#arr22)"/>
      <line x1="62" y1="184" x2="62" y2="28" stroke="#1b242c" stroke-width="2" marker-end="url(#arr22)"/>
      <text x="62" y="18" text-anchor="middle" font-size="12.5" font-weight="700">อุณหภูมิ (°C)</text>
      <text x="372" y="188" font-size="12.5" font-weight="700">เวลา (นาที)</text>

      <!-- Dashed guides -->
      <g stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,3">
        <line x1="62" y1="142" x2="96" y2="142"/>
        <line x1="62" y1="104" x2="142" y2="104"/>
        <line x1="62" y1="66" x2="234" y2="66"/>
        <line x1="142" y1="104" x2="142" y2="184"/>
        <line x1="188" y1="104" x2="188" y2="184"/>
        <line x1="234" y1="66" x2="234" y2="184"/>
        <line x1="316" y1="66" x2="316" y2="184"/>
      </g>

      <!-- Heating curve -->
      <polyline points="96,142 142,104 188,104 234,66 316,66 336,42" fill="none" stroke="#1b5e5b" stroke-width="2.8" stroke-linejoin="round"/>

      <!-- Region labels -->
      <text x="122" y="148" text-anchor="middle" font-size="14" font-weight="700" fill="#a66c1a">A</text>
      <text x="165" y="138" text-anchor="middle" font-size="14" font-weight="700" fill="#a66c1a">B</text>
      <text x="212" y="132" text-anchor="middle" font-size="14" font-weight="700" fill="#a66c1a">C</text>
      <text x="275" y="114" text-anchor="middle" font-size="14" font-weight="700" fill="#a66c1a">D</text>

      <!-- Y ticks -->
      <g font-size="12" fill="#4a5966" text-anchor="end">
        <text x="54" y="146">20</text><text x="54" y="108">40</text><text x="54" y="70">60</text>
      </g>
      <!-- X ticks -->
      <g font-size="12" fill="#4a5966" text-anchor="middle">
        <text x="62" y="202">0</text><text x="96" y="202">10</text><text x="142" y="202">30</text>
        <text x="188" y="202">50</text><text x="234" y="202">70</text><text x="316" y="202">120</text>
      </g>
    </svg>
  `,

  26: `
    <svg viewBox="0 0 320 210" width="300" role="img" aria-label="แผนภาพข้อ 26 ทรงกลมวางในซอกระหว่างกำแพงแนวดิ่งกับพื้นเอียง 37 องศา">
      <!-- Vertical wall -->
      <line x1="72" y1="22" x2="72" y2="178" stroke="#1b242c" stroke-width="2.8"/>
      <!-- Horizontal dashed reference -->
      <line x1="72" y1="178" x2="286" y2="178" stroke="#768491" stroke-width="1.6" stroke-dasharray="5,4"/>
      <!-- Inclined plane 37 deg (tan 37 = 0.75) -->
      <line x1="72" y1="178" x2="264" y2="34" stroke="#1b242c" stroke-width="2.8"/>
      <!-- Angle 37 deg -->
      <path d="M138,178 A66,66 0 0,0 125,138" fill="none" stroke="#c88a2e" stroke-width="1.8"/>
      <text x="144" y="168" font-size="14" font-weight="700" fill="#a66c1a">37°</text>
      <!-- Sphere resting tangent to wall (x=72) and incline -->
      <!-- R = 48: center at (120, 82) -> distance to line 3x+4y-928? Let's compute exact: wall x=72 -> cx=120. Line passes (72,178) slope -3/4 -> y = 178 - 0.75(x-72). Distance from (120, cy) to 0.75x + y - 232 = 0 is |90+cy-232|/1.25 = 48 -> 142 - cy = 60 -> cy = 82! Exact tangent! -->
      <circle cx="120" cy="82" r="48" fill="#eaf4f2" stroke="#1b5e5b" stroke-width="2.4"/>
    </svg>
  `,

  29: `
    <svg viewBox="0 0 400 205" width="380" role="img" aria-label="แผนภาพข้อ 29 ทรงกระบอกลอยในของเหลว A และของเหลว B">
      <defs>
        <marker id="arr29" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M0,1 L10,5 L0,9 z" fill="#1b242c"/>
        </marker>
      </defs>

      <!-- Beaker A -->
      <rect x="44" y="72" width="128" height="92" fill="#e0f2fe"/>
      <polyline points="44,34 44,164 172,164 172,34" fill="none" stroke="#1b242c" stroke-width="2.2"/>
      <!-- Cylinder A (height 96, 2/3 submerged = 64px below y=72 -> y=40..136) -->
      <rect x="96" y="40" width="26" height="96" fill="#fffdf9" stroke="#1b5e5b" stroke-width="2.2"/>
      <line x1="82" y1="74" x2="82" y2="134" stroke="#1b242c" stroke-width="1.4" marker-start="url(#arr29)" marker-end="url(#arr29)"/>
      <text x="64" y="101" text-anchor="middle" font-size="13" font-weight="700">2L</text>
      <line x1="55" y1="105" x2="73" y2="105" stroke="#1b242c" stroke-width="1.3"/>
      <text x="64" y="119" text-anchor="middle" font-size="13" font-weight="700">3</text>
      <text x="108" y="188" text-anchor="middle" font-size="14" font-weight="700" fill="#1b5e5b">ของเหลว A</text>

      <!-- Beaker B -->
      <rect x="228" y="72" width="128" height="92" fill="#fef3c7"/>
      <polyline points="228,34 228,164 356,164 356,34" fill="none" stroke="#1b242c" stroke-width="2.2"/>
      <!-- Cylinder B (height 96, 4/5 submerged = 77px below y=72 -> y=53..149) -->
      <rect x="280" y="53" width="26" height="96" fill="#fffdf9" stroke="#1b5e5b" stroke-width="2.2"/>
      <line x1="266" y1="74" x2="266" y2="147" stroke="#1b242c" stroke-width="1.4" marker-start="url(#arr29)" marker-end="url(#arr29)"/>
      <text x="248" y="106" text-anchor="middle" font-size="13" font-weight="700">4L</text>
      <line x1="239" y1="110" x2="257" y2="110" stroke="#1b242c" stroke-width="1.3"/>
      <text x="248" y="124" text-anchor="middle" font-size="13" font-weight="700">5</text>
      <text x="292" y="188" text-anchor="middle" font-size="14" font-weight="700" fill="#a66c1a">ของเหลว B</text>
    </svg>
  `
};
