/* ==========================================================================
   Physics P'Arm — A-Level Physics Pretest ชุดที่ 1 (30 ข้อ • 100 คะแนน)
   All videos, written solutions, and exam PDF linked directly from Google Drive
   ========================================================================== */

window.COURSE_DATA = {
  id: "pretest-1",
  title: "A-Level ฟิสิกส์ Pretest ชุดที่ 1",
  brand: "Physics P'Arm",
  instructor: "ครูพี่อาร์ม (ฟิสิกส์ออนไลน์ by ครูพี่อาร์ม)",
  subtitle: "ตะลุยข้อสอบจำลอง A-Level ฟิสิกส์ ครบทั้ง 30 ข้อ (ปรนัย 25 ข้อ + อัตนัยระบายตัวเลข 5 ข้อ) พร้อมวิดีโอเฉลยและภาพวิธีทำละเอียดทุกข้อ",
  totalPoints: 100,
  durationMinutes: 90,
  driveFolderId: "1GSmm-4p6lfQF5MGGWA--cmUULJXaw9qC",
  pdfDriveId: "1uRY9Nag0yWjQcGaf2tY_5bBQBGMmg08I",
  topics: [
    { id: "กลศาสตร์", icon: "⚙️", desc: "เลขนัยสำคัญ การเคลื่อนที่ นิวตัน สมดุล งานพลังงาน โมเมนตัม วงกลม โพรเจกไทล์ ความโน้มถ่วง" },
    { id: "คลื่นและแสง", icon: "🌊", desc: "คลื่นกล ปริซึม เสียงและการได้ยิน บีตส์ สลิต กระจกโค้ง" },
    { id: "ไฟฟ้าและแม่เหล็ก", icon: "⚡", desc: "ไฟฟ้าสถิต ตัวเก็บประจุ ไฟฟ้ากระแสตรง ไฟฟ้ากระแสสลับ สนามแม่เหล็ก" },
    { id: "สมบัติสสารและความร้อน", icon: "🌡️", desc: "ความตึงผิว แรงพยุง แบร์นูลลี ความร้อนและแก๊ส ทฤษฎีจลน์" },
    { id: "ฟิสิกส์แผนใหม่", icon: "⚛️", desc: "ปรากฏการณ์โฟโตอิเล็กทริก ฟิสิกส์นิวเคลียร์" }
  ],
  constants: [
    { name: "ความเร่งโน้มถ่วงบริเวณผิวโลก", value: "$g = 9.8\\text{ m/s}^2$" },
    { name: "อัตราเร็วแสงในสุญญากาศ", value: "$c = 3 \\times 10^8\\text{ m/s}$" },
    { name: "ค่าคงตัวของแก๊ส", value: "$R = 8.3\\text{ J/(mol}\\cdot\\text{K)}$" },
    { name: "ค่าคงตัวอาโวกาโดร", value: "$N_A = 6.0 \\times 10^{23}\\text{ mol}^{-1}$" },
    { name: "ค่าคงตัวโบลต์ชมันน์", value: "$k_B = 1.4 \\times 10^{-23}\\text{ J/K}$" },
    { name: "รัศมีโบร์", value: "$a_0 = 5.3 \\times 10^{-11}\\text{ m}$" },
    { name: "ค่าคงตัวของพลังค์", value: "$h = 6.6 \\times 10^{-34}\\text{ J}\\cdot\\text{s}$" },
    { name: "ค่าประจุไฟฟ้าของอิเล็กตรอน", value: "$e = -1.6 \\times 10^{-19}\\text{ C}$" },
    { name: "ค่ามวลของอิเล็กตรอน", value: "$m_e = 9.1 \\times 10^{-31}\\text{ kg}$" }
  ],
  questions: [
    // ======================= ตอนที่ 1: ปรนัย 5 ตัวเลือก (ข้อ 1–25) =======================
    {
      number: 1,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "กลศาสตร์",
      subtopic: "ธรรมชาติและเลขนัยสำคัญ",
      difficulty: "พื้นฐาน",
      videoDriveId: "1uAE9LlnKZ-Fr4UUW9rriHRnc3_EcK9Ac",
      solutionDriveId: "1DMLJ5y0Ryzwee7XNPj5PnhJQi5pNTj6F",
      promptHtml: `
        <p>พิจารณาข้อมูลต่อไปนี้</p>
        <p style="margin-left:16px">ก. ความยาวของเส้นรอบรูปสามเหลี่ยมที่ได้จากการวัด<br/>
        <strong>$2.41\\text{ cm} + 5.47\\text{ cm} + 12.50\\text{ cm}$</strong></p>
        <p style="margin-left:16px">ข. ระยะทางหนึ่งที่คำนวณได้จากการวัด <strong>$22.80\\text{ m/s} \\times 3.10\\text{ s}$</strong></p>
        <p style="margin-left:16px">ค. ความต้านทานตัวหนึ่งที่คำนวณได้จากการวัด <strong>$18.0\\text{ V} / 3.0\\text{ A}$</strong></p>
        <p>จากข้อมูลเบื้องต้นเมื่อคำนึงถึงเลขนัยสำคัญ ข้อใดถูกต้อง</p>
      `,
      choices: [
        "ผลการคำนวณข้อ ก. มีเลขนัยสำคัญเท่ากับ ข้อ ข.",
        "ผลการคำนวณข้อ ข. มีเลขนัยสำคัญเท่ากับ ข้อ ค.",
        "ผลการคำนวณข้อ ค. มีจำนวนเลขนัยสำคัญมากกว่าข้อ ข.",
        "ผลการคำนวณข้อ ก. มีจำนวนเลขนัยสำคัญมากกว่า ข้อ ข.",
        "ผลการคำนวณข้อ ก. , ข. และ ค. มีเลขนัยสำคัญเท่ากันทั้งหมด"
      ],
      correctAnswer: 4,
      keyFormulas: [
        "บวก/ลบ: ยึดตำแหน่งทศนิยมน้อยที่สุด",
        "คูณ/หาร: ยึดจำนวนเลขนัยสำคัญน้อยที่สุด"
      ],
      quickExplanation: "ข้อ ก. $2.41 + 5.47 + 12.50 = 20.38\\text{ cm}$ (ทศนิยม 2 ตำแหน่ง $\\rightarrow$ เลขนัยสำคัญ <strong>4 ตัว</strong>), ข้อ ข. คูณกันยึด $3.10$ (<strong>3 ตัว</strong>), ข้อ ค. หารกันยึด $3.0$ (<strong>2 ตัว</strong>) ดังนั้น ก. มีจำนวนเลขนัยสำคัญมากกว่า ข."
    },
    {
      number: 2,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "กลศาสตร์",
      subtopic: "การเคลื่อนที่แนวตรง",
      difficulty: "ปานกลาง",
      videoDriveId: "1_PsVUv-2gelDMghL7c8gNNm3lHFD8MW3",
      solutionDriveId: "1FzW-NhvJ13vv78TUFuSyYSNmXTblar80",
      promptHtml: `
        <p>นักกระโดดร่มพสุธา กระโดดลงมาจากเครื่องบิน เมื่อลงมาได้ <strong>$5\\text{ วินาที}$</strong> เขาจึงกระตุกร่มกางออก ทำให้เขาเคลื่อนที่ลงด้วย<strong>ความหน่วง $5\\text{ m/s}^2$</strong> ปรากฏว่าเขาถึงพื้นด้วยอัตราเร็ว <strong>$5\\text{ m/s}$</strong> จงหาว่าขณะที่เขากระโดดเครื่องบินอยู่สูงจากพื้นเท่าใด (ให้ใช้ค่า $g = 10\\text{ m/s}^2$ สำหรับโจทย์ข้อนี้)</p>
      `,
      choices: ["$125\\text{ m}$", "$250\\text{ m}$", "$372.5\\text{ m}$", "$377.5\\text{ m}$", "$400\\text{ m}$"],
      correctAnswer: 3,
      keyFormulas: [
        "$s = ut + \\frac{1}{2}at^2$",
        "$v = u + at$",
        "$v^2 = u^2 + 2as$"
      ],
      quickExplanation: "ช่วงแรก (ตกอิสระ $5\\text{ s}$): $s_1 = \\frac{1}{2}(10)(5^2) = 125\\text{ m}$ และ $v_1 = 10(5) = 50\\text{ m/s}$ ช่วงสอง (กางร่ม $a = -5\\text{ m/s}^2$): $5^2 = 50^2 + 2(-5)s_2 \\Rightarrow s_2 = 247.5\\text{ m}$ รวมความสูง $H = 125 + 247.5 = 372.5\\text{ m}$"
    },
    {
      number: 3,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "กลศาสตร์",
      subtopic: "แรงและกฎการเคลื่อนที่ของนิวตัน",
      difficulty: "ปานกลาง",
      videoDriveId: "1qAAgfALw9BEjIKRokf8on6XfcaK4VIIa",
      solutionDriveId: "1fdCuwpszeJgXcEAVQcgkWMHY2vjvAMMG",
      promptHtml: `
        <p>วัตถุรูปทรงลูกบาศก์มวล <strong>$2.0\\text{ กิโลกรัม}$</strong> วางอยู่บนพื้นระดับลื่น เมื่อออกแรง $3$ แรงกระทำต่อวัตถุในทิศทางขนานกับพื้นและแนวแรงทั้งหมดผ่านจุดศูนย์กลางมวลพอดี และไม่ทำให้วัตถุล้ม ถ้ามีแรงสองแรงขนาด <strong>$10\\text{ นิวตัน}$</strong> เท่ากันกระทำต่อวัตถุในทิศตะวันออกและกระทำต่อวัตถุในทิศเหนือ อยากทราบว่าแรงที่เหลืออีกแรงจะต้องมีขนาดและทิศใด จึงจะทำให้วัตถุเคลื่อนที่ด้วยความเร่ง <strong>$5\\text{ เมตรต่อวินาที}^2$</strong> ในทิศตะวันตกเฉียงใต้</p>
      `,
      choices: [
        "$20\\text{ N}$ ทิศตะวันตกเฉียงเหนือ",
        "$24\\text{ N}$ ทิศตะวันตกเฉียงเหนือ",
        "$20\\text{ N}$ ทิศตะวันตกเฉียงใต้",
        "$24\\text{ N}$ ทิศตะวันออกเฉียงเหนือ",
        "$24\\text{ N}$ ทิศตะวันตกเฉียงใต้"
      ],
      correctAnswer: 5,
      keyFormulas: [
        "$\\Sigma \\vec{F} = m\\vec{a}$",
        "$F_{12} = \\sqrt{F_1^2 + F_2^2}$"
      ],
      quickExplanation: "รวมแรง $10\\text{ N}$ ทิศตะวันออกและทิศเหนือได้ $10\\sqrt{2} = 14\\text{ N}$ ทิศตะวันออกเฉียงเหนือ ต้องการแรงลัพธ์ $\\Sigma F = ma = 2(5) = 10\\text{ N}$ ทิศตะวันตกเฉียงใต้ (ตรงข้ามกันพอดี) ดังนั้นแรงที่สามต้องหักล้าง $14\\text{ N}$ และเหลือ $10\\text{ N}$ จึงมีขนาด $14 + 10 = 24\\text{ N}$ ทิศตะวันตกเฉียงใต้"
    },
    {
      number: 4,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "กลศาสตร์",
      subtopic: "สมดุลกล",
      difficulty: "ปานกลาง",
      hasDiagram: true,
      videoDriveId: "1K2NRS-dQbXxe4T_kFvr0S_1iyCfDqn4J",
      solutionDriveId: "1jpxJKngiZcZZsLqhTC2MhQX5AxgjSMj3",
      promptHtml: `
        <p>มีเชือกเบายาว <strong>$20.0\\text{ เซนติเมตร}$</strong> ผูกวัตถุหนัก <strong>$4.0\\text{ นิวตัน}$</strong> แขวนให้อยู่ในแนวดิ่ง ใช้ตาชั่งสปริง<strong>ดึงเชือกที่จุดกึ่งกลางเชือก</strong>ให้วัตถุขยับออกจากตำแหน่งเดิม <strong>$6.0\\text{ เซนติเมตร}$</strong> ต้องใช้แรง $F$ และจะได้แรง $T$ กี่นิวตัน ตามลำดับ</p>
      `,
      choices: [
        "$3.0\\text{ นิวตัน}$ และ $6.7\\text{ นิวตัน}$",
        "$4.0\\text{ นิวตัน}$ และ $6.7\\text{ นิวตัน}$",
        "$3.0\\text{ นิวตัน}$ และ $5.0\\text{ นิวตัน}$",
        "$4.0\\text{ นิวตัน}$ และ $5.0\\text{ นิวตัน}$",
        "$5.0\\text{ นิวตัน}$ และ $4.0\\text{ นิวตัน}$"
      ],
      correctAnswer: 3,
      keyFormulas: [
        "$\\Sigma F_y = 0 \\Rightarrow T\\cos\\theta = mg$",
        "$\\Sigma F_x = 0 \\Rightarrow F = T\\sin\\theta$"
      ],
      quickExplanation: "ดึงที่จุดกึ่งกลางทำให้เชือกช่วงบนยาว $10\\text{ cm}$ เยื้องออก $6\\text{ cm}$ เกิดสามเหลี่ยมมุมฉาก $6\\text{-}8\\text{-}10$ ($\\sin\\theta = 3/5, \\cos\\theta = 4/5$) จาก $T\\cos\\theta = 4.0 \\Rightarrow T = 5.0\\text{ N}$ และ $F = T\\sin\\theta = 3.0\\text{ N}$"
    },
    {
      number: 5,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "กลศาสตร์",
      subtopic: "งานและพลังงาน",
      difficulty: "ปานกลาง",
      hasDiagram: true,
      videoDriveId: "1KAWkXYhpEZphE5XlPhS4YQJLG78yUUWd",
      solutionDriveId: "1JxRM0qlTLhQr5EHl7hSxwf5dvRBmQtVf",
      promptHtml: `
        <p>จับมวล $M$ ไว้ให้สปริงอยู่ในสภาวะไม่ยืดไม่หดแล้วปล่อยทันที สปริงจะยืดจากเดิมเท่าใดขณะที่พลังงานจลน์ของมวล $M$ เท่ากับพลังงานศักย์ยืดหยุ่นของสปริง ให้ $k$ แทนค่าคงตัวของสปริง</p>
      `,
      choices: [
        "$\\dfrac{mg}{k}$",
        "$\\dfrac{2mg}{k}$",
        "$\\dfrac{4mg}{k}$",
        "$\\dfrac{8mg}{k}$",
        "$\\dfrac{16mg}{k}$"
      ],
      correctAnswer: 1,
      keyFormulas: [
        "$mgh = E_k + E_{ps}$",
        "$E_{ps} = \\frac{1}{2}kx^2$"
      ],
      quickExplanation: "เมื่อมวลตกลงมาเป็นระยะ $x$ กฎอนุรักษ์พลังงานให้ $mgx = E_k + E_{ps}$ โจทย์กำหนด $E_k = E_{ps}$ ดังนั้น $mgx = 2(\\frac{1}{2}kx^2) = kx^2 \\Rightarrow x = \\frac{mg}{k}$"
    },
    {
      number: 6,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "กลศาสตร์",
      subtopic: "โมเมนตัมและการดล",
      difficulty: "ปานกลาง",
      hasDiagram: true,
      videoDriveId: "1EEUiQa2BWH0UprlXz8BD_HflV1DV3mwB",
      solutionDriveId: "1g0LxKtTePkJsghvV4ls6kimcN4_OwHj3",
      promptHtml: `
        <p>ลูกเทนนิสมวล <strong>$200\\text{ กรัม}$</strong> เคลื่อนที่เข้ากระทบกำแพงด้วยความเร็ว <strong>$40\\text{ เมตรต่อวินาที}$</strong> ในแนวระดับ แล้วกระดอนออกมาในทิศตรงข้าม แรงที่กระทำต่อลูกบอลและเวลาที่ตกกระทบเป็นดังกราฟ พิจารณาข้อความใดถูกต้อง</p>
      `,
      choices: [
        "ลูกเทนนิสกระดอนออกมาด้วยความเร็ว $10\\text{ เมตรต่อวินาที}$ และมีแรงเฉลี่ยที่กำแพงขนาด $1000\\text{ N}$",
        "ลูกเทนนิสกระดอนออกมาด้วยความเร็ว $10\\text{ เมตรต่อวินาที}$ และมีแรงเฉลี่ยที่กำแพงขนาด $500\\text{ N}$",
        "ลูกเทนนิสกระดอนออกมาด้วยความเร็ว $10\\text{ เมตรต่อวินาที}$ และมีแรงเฉลี่ยที่กำแพงขนาด $250\\text{ N}$",
        "ลูกเทนนิสกระดอนออกมาด้วยความเร็ว $90\\text{ เมตรต่อวินาที}$ และมีแรงเฉลี่ยที่กำแพงขนาด $1000\\text{ N}$",
        "ลูกเทนนิสกระดอนออกมาด้วยความเร็ว $90\\text{ เมตรต่อวินาที}$ และมีแรงเฉลี่ยที่กำแพงขนาด $500\\text{ N}$"
      ],
      correctAnswer: 2,
      keyFormulas: [
        "$I = \\text{พื้นที่ใต้กราฟ } F\\text{-}t = m(v - u)$",
        "$F_{\\text{avg}} = \\dfrac{I}{\\Delta t}$"
      ],
      quickExplanation: "การดล $I = \\frac{1}{2}(1000)(20\\times 10^{-3}) = 10\\text{ N}\\cdot\\text{s}$ ได้แรงเฉลี่ย $F_{\\text{avg}} = \\frac{10}{0.02} = 500\\text{ N}$ และจาก $10 = 0.2(v - (-40)) \\Rightarrow v = 10\\text{ m/s}$"
    },
    {
      number: 7,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "กลศาสตร์",
      subtopic: "การเคลื่อนที่แบบวงกลมในแนวดิ่ง",
      difficulty: "ท้าทาย",
      hasDiagram: true,
      videoDriveId: "1yuxt8FvlaEl-LDYetLdt8EYBLSLrC7Ya",
      solutionDriveId: "1r8tWy3GuZu70RK7xLOXm-MufE7uhLX9T",
      promptHtml: `
        <p>มวล $m$ ติดที่ปลายเชือกยาว $l$ แบบลูกตุ้มอย่างง่าย ถ้าปล่อยมวลจากตำแหน่งที่เชือกทำมุม <strong>$90\\text{ องศา}$</strong> กับแนวดิ่งดังรูป เมื่อมวลเคลื่อนที่ถึงจุดที่เชือกทำมุมกับแนวดิ่ง <strong>$30\\text{ องศา}$</strong> จงหาขนาดความเร่งของมวลนี้ที่ขณะนั้น</p>
      `,
      choices: [
        "$g\\sqrt{3}$",
        "$\\dfrac{g}{2}\\sqrt{3}$",
        "$\\dfrac{g}{2}\\sqrt{7}$",
        "$\\dfrac{g}{2}\\sqrt{13}$",
        "$\\dfrac{g}{2}\\sqrt{19}$"
      ],
      correctAnswer: 4,
      keyFormulas: [
        "$a_c = \\dfrac{v^2}{l} = 2g\\cos\\theta$",
        "$a_t = g\\sin\\theta$",
        "$a = \\sqrt{a_c^2 + a_t^2}$"
      ],
      quickExplanation: "อนุรักษ์พลังงานได้ $v^2 = 2gl\\cos 30^\\circ = \\sqrt{3}gl$ จึงได้ความเร่งเข้าสู่ศูนย์กลาง $a_c = g\\sqrt{3}$ และความเร่งแนวเส้นสัมผัส $a_t = g\\sin 30^\\circ = \\frac{g}{2}$ รวมความเร่งลัพธ์ $a = \\sqrt{3g^2 + \\frac{g^2}{4}} = \\frac{g}{2}\\sqrt{13}$"
    },
    {
      number: 8,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "กลศาสตร์",
      subtopic: "การเคลื่อนที่แบบโพรเจกไทล์",
      difficulty: "ท้าทาย",
      hasDiagram: true,
      videoDriveId: "1WONGpafjvdjqN1YH23Joa57JlNZcmo6f",
      solutionDriveId: "1bXhLLb84E4r414E42imC8dwBwUISlkwb",
      promptHtml: `
        <p>เครื่องบินบินในแนวระดับด้วยความเร็ว <strong>$180\\text{ กิโลเมตรต่อชั่วโมง}$</strong> สูงจากพื้นดิน <strong>$888\\text{ เมตร}$</strong> จะทิ้งเวชภัณฑ์ให้ตกลงบนเป้าหมายที่อยู่บนพื้นดินในแนวราบ เวชภัณฑ์ถูกปล่อยขณะที่เครื่องบินอยู่ที่จุด $A$ ร่มที่ใช้แขวนเวชภัณฑ์กางออกขณะถึงจุด $B$ แล้วเคลื่อนที่ลงในแนวดิ่งด้วย<strong>ความเร็วคงที่ $17.6\\text{ เมตรต่อวินาที}$</strong> ถ้าต้องการให้ใช้เวลา <strong>$50\\text{ วินาที}$</strong> ตั้งแต่เริ่มปล่อยจนกระทบเป้าหมายบนพื้นดิน จงหาว่า ต้องปล่อยเวชภัณฑ์เมื่อเห็นเป้าหมายอยู่ไกลออกไปเท่าใดในแนวราบ จากจุด $A$ ถึงจุด $B$</p>
      `,
      choices: ["$180\\text{ เมตร}$", "$200\\text{ เมตร}$", "$250\\text{ เมตร}$", "$400\\text{ เมตร}$", "$600\\text{ เมตร}$"],
      correctAnswer: 2,
      keyFormulas: [
        "$s_y = \\frac{1}{2}gt_1^2 + v(t_{\\text{total}} - t_1)$",
        "$s_x = u_x t_1$"
      ],
      quickExplanation: "แปลงความเร็ว $u_x = 180\\text{ km/h} = 50\\text{ m/s}$ แทนระยะดิ่งรวมด้วย $g = 9.8\\text{ m/s}^2$: $4.9t_1^2 + 17.6(50 - t_1) = 888 \\Rightarrow 4.9t_1^2 - 17.6t_1 - 8 = 0$ ได้ $t_1 = 4\\text{ s}$ จึงได้ระยะราบ $s_x = 50 \\times 4 = 200\\text{ เมตร}$"
    },
    {
      number: 9,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "คลื่นและแสง",
      subtopic: "คลื่นกลและการสะท้อนปลายอิสระ",
      difficulty: "ท้าทาย",
      hasDiagram: true,
      videoDriveId: "1LwLOFOVPMIeDCdGq0sSNz0BEOFHdeMT5",
      solutionDriveId: "1mIOnByrwQkd7y3TPdlIvTnZPmgYaboFJ",
      promptHtml: `
        <p>ถ้าเราทำให้เกิดคลื่นดลในเส้นเชือก ตามเวลา ดังภาพ ก และ ข<br/>
        <strong>ถัดจากภาพ ข อีกนานเท่าใดคลื่นดลทั้งสองจึงจะซ้อนทับแบบเสริมกันครั้งแรก</strong></p>
      `,
      choices: ["$5\\text{ วินาที}$", "$6\\text{ วินาที}$", "$10\\text{ วินาที}$", "$11\\text{ วินาที}$", "$12\\text{ วินาที}$"],
      correctAnswer: 2,
      keyFormulas: [
        "$v = \\dfrac{\\Delta x}{\\Delta t}$",
        "ปลายอิสระ: สะท้อนโดยไม่กลับเฟส"
      ],
      quickExplanation: "จากภาพ ก ไป ข คลื่นเคลื่อนที่ $5\\text{ m}$ ใน $5\\text{ s} \\Rightarrow v = 1\\text{ m/s}$ เมื่อสะท้อนปลายอิสระที่ $x=10\\text{ m}$ จะไม่เปลี่ยนเฟส (ท้องคลื่นยังคงนำหน้า) ที่ $t = 11\\text{ s}$ (ถัดจากภาพ ข อีก $6\\text{ s}$) ท้องคลื่นของทั้งสองลูกจะมาซ้อนทับกันพอดีที่ช่วง $x = 7\\text{–}8\\text{ m}$"
    },
    {
      number: 10,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "คลื่นและแสง",
      subtopic: "การหักเหและสะท้อนกลับหมดในปริซึม",
      difficulty: "ท้าทาย",
      hasDiagram: true,
      videoDriveId: "1gwpQz6qYaIRCXpuEUyZj52pgu1Ss37Yc",
      solutionDriveId: "1TaXPlCkgxMQYO5apjxedPGbMSclPSoCO",
      promptHtml: `
        <p>ปริซึมทำด้วยแก้วดรรชนีหักเหแก้วเป็น $n$ มุมยอดของปริซึมเท่ากับ $\\alpha$ จงหาค่าของมุม $\\theta$</p>
      `,
      choices: [
        "$\\arccos(n\\cos\\alpha)$",
        "$\\arcsin(n\\sin 2\\alpha)$",
        "$\\arcsin(n\\cos 2\\alpha)$",
        "$\\arccos(n\\sin 2\\alpha)$",
        "$\\arccos(n\\cos 2\\alpha)$"
      ],
      correctAnswer: 5,
      keyFormulas: [
        "$n_1\\sin\\theta_1 = n_2\\sin\\theta_2$",
        "$\\sin(90^\\circ - \\phi) = \\cos\\phi$"
      ],
      quickExplanation: "แสงเข้าตั้งฉากด้านซ้ายไปกระทบด้านเอียงด้วยมุมตกกระทบ $\\alpha$ แล้วสะท้อนกลับหมดด้วยมุมสะท้อน $\\alpha$ พุ่งลงมากระทบฐานด้วยมุมตกกระทบ $90^\\circ - 2\\alpha$ ใช้กฎของสเนลล์ออกสู่อากาศ: $n\\sin(90^\\circ - 2\\alpha) = 1\\cdot\\sin(90^\\circ - \\theta) \\Rightarrow \\cos\\theta = n\\cos 2\\alpha \\Rightarrow \\theta = \\arccos(n\\cos 2\\alpha)$"
    },
    {
      number: 11,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "คลื่นและแสง",
      subtopic: "เสียงและระดับเสียง",
      difficulty: "พื้นฐาน",
      hasDiagram: true,
      videoDriveId: "1kv5Bfl3kVpCzqks31QV_L0LWuNXqQb5b",
      solutionDriveId: "1mT9JGt5Uo6uDl3Va6dkLHuo0lKHZyt8_",
      promptHtml: `
        <p>ในการศึกษาเสียงจากแหล่งกำเนิดเสียงที่เป็นจุดและให้กำลังเสียงคงที่ แผ่คลื่นเสียงที่มีความถี่ <strong>$400\\text{ เฮิรตซ์}$</strong> ออกมาทุกทิศทาง โดยการทดสอบการได้ยินเสียงของนักเรียนคนหนึ่งจากการยืนอยู่ที่ตำแหน่งหนึ่งซึ่งมี<strong>ความเข้มเสียงเท่ากับ $1.0 \\times 10^{-11}\\text{ วัตต์ต่อตารางเมตร}$</strong> กำหนดให้ ความสัมพันธ์ระหว่างระดับเสียงที่นักเรียนคนนั้นได้ยินที่ความถี่ต่างๆ เป็นดังกราฟ</p>
        <p>จากการศึกษา ระดับเสียงจะมีค่าเท่าใด และนักเรียนได้ยินเสียงหรือไม่</p>
      `,
      choices: [
        "ระดับเสียง $1\\text{ dB}$ — ได้ยินเสียง",
        "ระดับเสียง $1\\text{ dB}$ — ไม่ได้ยินเสียง",
        "ระดับเสียง $10\\text{ dB}$ — ได้ยินเสียง",
        "ระดับเสียง $10\\text{ dB}$ — ไม่ได้ยินเสียง",
        "ระดับเสียง $20\\text{ dB}$ — ได้ยินเสียง"
      ],
      correctAnswer: 4,
      keyFormulas: [
        "$\\beta = 10\\log\\left(\\dfrac{I}{I_0}\\right)$",
        "$I_0 = 10^{-12}\\text{ W/m}^2$"
      ],
      quickExplanation: "คำนวณระดับเสียง $\\beta = 10\\log\\left(\\frac{10^{-11}}{10^{-12}}\\right) = 10\\text{ dB}$ แต่จากกราฟที่ความถี่ $400\\text{ Hz}$ ขีดเริ่มเปลี่ยนของการได้ยินอยู่ที่ $20\\text{ dB}$ ดังนั้น $10\\text{ dB} < 20\\text{ dB}$ นักเรียนจึง<strong>ไม่ได้ยินเสียง</strong>"
    },
    {
      number: 12,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "คลื่นและแสง",
      subtopic: "แสงเชิงคลื่น (สลิตเดี่ยวและสลิตคู่)",
      difficulty: "ปานกลาง",
      videoDriveId: "1F4wy5kBu5sj3Bu5GSfO_HvJMPpTUwSJP",
      solutionDriveId: "1F-R0VinT8U7Nb7of8lQxLG6z2YM1k34K",
      promptHtml: `
        <p>ทดลองฉายแสงความยาวคลื่นค่าหนึ่ง ผ่านสลิตเดี่ยวและสลิตคู่ โดยสลิตอยู่ห่างจากฉากเท่ากัน ถ้าต้องการให้<strong>แถบมืดแถบที่ $3$</strong> จากการเลี้ยวเบนของแสงที่ตกตั้งฉากกับสลิตเดี่ยว ตรงกับ<strong>แถบมืดแถบที่ $5$</strong> ของแสงที่ตกตั้งฉากกับสลิตคู่ ระยะระหว่างช่องของสลิตคู่ต้องเป็นกี่เท่าของความกว้างสลิตเดี่ยว</p>
      `,
      choices: ["$\\dfrac{2}{3}$", "$\\dfrac{3}{2}$", "$\\dfrac{3}{5}$", "$\\dfrac{5}{3}$", "$\\dfrac{5}{2}$"],
      correctAnswer: 2,
      keyFormulas: [
        "สลิตเดี่ยว (มืด): $a\\dfrac{x}{L} = n\\lambda$",
        "สลิตคู่ (มืด): $d\\dfrac{x}{L} = \\left(n - \\frac{1}{2}\\right)\\lambda$"
      ],
      quickExplanation: "แถบมืดที่ $3$ สลิตเดี่ยว: $\\frac{x}{L} = \\frac{3\\lambda}{a}$ ส่วนแถบมืดที่ $5$ สลิตคู่: $\\frac{x}{L} = \\frac{(5 - 0.5)\\lambda}{d} = \\frac{4.5\\lambda}{d}$ จับเท่ากันจะได้ $\\frac{d}{a} = \\frac{4.5}{3} = \\frac{3}{2}$"
    },
    {
      number: 13,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "คลื่นและแสง",
      subtopic: "กระจกเงาราบและกระจกนูน",
      difficulty: "ท้าทาย",
      hasDiagram: true,
      videoDriveId: "1a00Sz7KG6OFzyDQO_7YKIOyZPKdr54_L",
      solutionDriveId: "1OE4kGvQfO5KcRTyWHzLlFSddiMhQMwUb",
      promptHtml: `
        <p>จัดอุปกรณ์ตามรูปพบว่า ภาพที่เกิดจากกระจกเงาราบ<strong>ไม่มีแพรัลแลกซ์</strong>ต่อภาพที่เกิดจากกระจกนูน กำหนดให้ $D > d$ ขนาดความยาวโฟกัสของกระจกเงานูนคือข้อใด</p>
      `,
      choices: [
        "$\\dfrac{D^2 - d^2}{2d}$",
        "$\\dfrac{d^2 - D^2}{D}$",
        "$\\dfrac{d(d - D)}{D - 2d}$",
        "$\\dfrac{d(D - d)}{D - 2d}$",
        "$\\dfrac{d^2 - D^2}{2D}$"
      ],
      correctAnswer: 1,
      keyFormulas: [
        "$\\dfrac{1}{f} = \\dfrac{1}{s} + \\dfrac{1}{s'}$"
      ],
      quickExplanation: "ภาพจากกระจกเงาราบอยู่หลังกระจกเงาราบเป็นระยะ $D$ ซึ่งตรงกับภาพเสมือนหลังกระจกนูนพอดี ดังนั้นสำหรับกระจกนูน $s = D + d$ และ $s' = -(D - d)$ แทนสูตรได้ $\\frac{1}{f} = \\frac{1}{D+d} - \\frac{1}{D-d} = \\frac{-2d}{D^2 - d^2}$ ขนาดความยาวโฟกัสจึงเท่ากับ $\\frac{D^2 - d^2}{2d}$"
    },
    {
      number: 14,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "ไฟฟ้าและแม่เหล็ก",
      subtopic: "ไฟฟ้าสถิตและสนามไฟฟ้าสม่ำเสมอ",
      difficulty: "พื้นฐาน",
      videoDriveId: "1omoIlT07byr7OZUGHciyXC5TVffjl3ar",
      solutionDriveId: "1S2JGUVK3zKnt3DqwRNpqEF8EWmTvhFya",
      promptHtml: `
        <p>อนุภาคมวล $m$ ประจุเป็นบวก เคลื่อนที่ภายใต้แรงโน้มถ่วง และแรงไฟฟ้าจากสนามไฟฟ้าสม่ำเสมอ $E$ ซึ่งชี้ขึ้นในแนวดิ่ง ถ้าอนุภาคตกด้วยความเร่ง $a$ จงหาค่าประจุของอนุภาค</p>
      `,
      choices: [
        "$\\dfrac{m}{E}(g - a)$",
        "$\\dfrac{m}{E}(g + a)$",
        "$\\dfrac{mg}{E}$",
        "$\\dfrac{ma}{E}$",
        "$\\dfrac{2m}{E}(g - a)$"
      ],
      correctAnswer: 1,
      keyFormulas: [
        "$\\Sigma F = ma$",
        "$F_E = qE$"
      ],
      quickExplanation: "ประจุบวกในสนามไฟฟ้าชี้ขึ้นจะมีแรงไฟฟ้า $qE$ ชี้ขึ้น ต้านน้ำหนัก $mg$ ที่ชี้ลง เมื่อตกด้วยความเร่ง $a$ ชี้ลง: $mg - qE = ma \\Rightarrow q = \\frac{m}{E}(g - a)$"
    },
    {
      number: 15,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "สมบัติสสารและความร้อน",
      subtopic: "ของไหลและความตึงผิว",
      difficulty: "ปานกลาง",
      hasDiagram: true,
      videoDriveId: "1a_KT9ePCo0BIF6i7w5sLPLHQBEV62ZuC",
      solutionDriveId: "1_AKs6hHkgxnS5dB4CKawfJPmoL7pnSzr",
      promptHtml: `
        <p>ในการวัดค่าความตึงผิวของน้ำ โดยใช้ตาชั่งสปริงและวงแหวนอะลูมิเนียมบาง เมื่อค่อยๆ ดึงวงแหวนขึ้นมาจากผิวน้ำพบว่า ขณะที่วงแหวนพอดีหลุดจากผิวน้ำตาชั่งสปริงอ่านค่าได้เป็น <strong>$3$ เท่าของน้ำหนักวงแหวนอะลูมิเนียม</strong> ถ้าวงแหวนอะลูมิเนียมมีมวล $M$ และเส้นผ่านศูนย์กลางวงแหวนเท่ากับ $d$ ความตึงผิวของน้ำมีค่าเท่าใด</p>
      `,
      choices: [
        "$\\dfrac{Mg}{2\\pi d}$",
        "$\\dfrac{Mg}{\\pi d}$",
        "$\\dfrac{2Mg}{\\pi d}$",
        "$\\dfrac{3Mg}{\\pi d}$",
        "$\\dfrac{Mg}{4\\pi d}$"
      ],
      correctAnswer: 2,
      keyFormulas: [
        "$F_s = Mg + \\gamma L$",
        "$L_{\\text{วงแหวน}} = 2\\pi d$"
      ],
      quickExplanation: "วงแหวนบางมีผิวสัมผัสน้ำทั้งขอบในและขอบนอก จึงมีความยาวผิวสัมผัส $L = 2(\\pi d) = 2\\pi d$ จากสมดุล $3Mg = Mg + \\gamma(2\\pi d) \\Rightarrow \\gamma = \\frac{2Mg}{2\\pi d} = \\frac{Mg}{\\pi d}$"
    },
    {
      number: 16,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "ไฟฟ้าและแม่เหล็ก",
      subtopic: "งานและพลังงานในสนามไฟฟ้า",
      difficulty: "ปานกลาง",
      hasDiagram: true,
      videoDriveId: "1S4WB-OmXM7mM9thN2e_qKMrvB8cEaI11",
      solutionDriveId: "1QcfUkKv_BHheRPtzIA0fhbkyPEA-Ftro",
      promptHtml: `
        <p>อนุภาคแอลฟามีมวล $m$ เคลื่อนที่เข้าไปในบริเวณที่สนามไฟฟ้าสม่ำเสมอ $E$ ถ้าอนุภาคแอลฟาเคลื่อนที่เข้าไปด้วยอัตราเร็ว $v$ และเคลื่อนที่ได้ระยะทาง $x$ ก่อนออกจากสนามไฟฟ้า ดังรูป อัตราเร็วของอนุภาคแอลฟาขณะออกจากสนามไฟฟ้าเป็นเท่าใด (กำหนดให้ประจุไฟฟ้าของอนุภาคแอลฟาเท่ากับ $+2e$)</p>
      `,
      choices: [
        "$v - \\sqrt{\\dfrac{4eEx}{m}}$",
        "$\\sqrt{v^2 - \\dfrac{2eEx}{m}}$",
        "$\\sqrt{v^2 + \\dfrac{2eEx}{m}}$",
        "$\\sqrt{v^2 + \\dfrac{4eEx}{m}}$",
        "$\\sqrt{v^2 - \\dfrac{4eEx}{m}}$"
      ],
      correctAnswer: 5,
      keyFormulas: [
        "$E_{k2} = E_{k1} + W_E$",
        "$W_E = -qEx$"
      ],
      quickExplanation: "ประจุ $+2e$ เคลื่อนที่สวนทิศสนามไฟฟ้า $E$ จึงถูกหน่วงด้วยแรง $F = 2eE$ จากทฤษฎีบทงาน-พลังงาน: $\\frac{1}{2}mv_f^2 = \\frac{1}{2}mv^2 - 2eEx \\Rightarrow v_f = \\sqrt{v^2 - \\frac{4eEx}{m}}$"
    },
    {
      number: 17,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "ไฟฟ้าและแม่เหล็ก",
      subtopic: "วงจรตัวเก็บประจุ",
      difficulty: "ท้าทาย",
      hasDiagram: true,
      videoDriveId: "1mekR3qv5tgNsQJBigGGFtAiduONTWzvW",
      solutionDriveId: "1Vy-q5QenH9UD5cSkgvh1tDdhrFmlcO-C",
      promptHtml: `
        <p>ความต่างศักย์ระหว่างจุด $A$ กับ $B$ มีค่าเท่าใด</p>
      `,
      choices: [
        "$\\varepsilon$",
        "$\\dfrac{\\varepsilon}{2}$",
        "$\\dfrac{\\varepsilon}{4}$",
        "$\\dfrac{\\varepsilon}{6}$",
        "$\\dfrac{\\varepsilon}{8}$"
      ],
      correctAnswer: 5,
      keyFormulas: [
        "อนุกรม: $\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2}$",
        "ขนาน: $C_{\\text{eq}} = C_1 + C_2$"
      ],
      quickExplanation: "ยุบวงจรแบบขั้นบันไดจากขวาไปซ้าย: ขวาสุด $C$ อนุกรม $C$ ได้ $\\frac{C}{2}$ ขนานกับ $\\frac{C}{2}$ ได้ $C$ ซึ่งทำซ้ำเหมือนกันทุกชั้น ทำให้แต่ละชั้นแบ่งศักย์ลงครึ่งหนึ่งพอดี ดังนั้น $V_{AB} = \\frac{1}{2} \\times \\frac{1}{2} \\times \\frac{1}{2}\\varepsilon = \\frac{\\varepsilon}{8}$"
    },
    {
      number: 18,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "ไฟฟ้าและแม่เหล็ก",
      subtopic: "ไฟฟ้ากระแสตรงและกำลังไฟฟ้า",
      difficulty: "ปานกลาง",
      hasDiagram: true,
      videoDriveId: "1xBSH3b_QOpcizrpoo0lHmI3i7YA7X3pk",
      solutionDriveId: "1fn0OePQakiLBExBpy5GM6cz6_V0mcIuf",
      promptHtml: `
        <p>หลอดไฟขนาด <strong>$6\\text{ วัตต์ } 12\\text{ โวลต์}$</strong> จำนวน $3$ หลอดนำมาต่อเข้ากับแหล่งกำเนิดไฟฟ้ากระแสตรงขนาด <strong>$12\\text{ โวลต์}$</strong> ดังรูป ให้ $P_1, P_2$ และ $P_3$ เป็นกำลังไฟฟ้าที่สูญเสียไปในหลอดไฟทั้งสาม ข้อใดต่อไปนี้อธิบายได้ถูกต้อง</p>
      `,
      choices: [
        "กำลังไฟฟ้าที่สูญเสียในหลอดไฟทั้งสามหลอดเท่ากันคือ $P_1 = P_2 = P_3$",
        "กำลังไฟฟ้าที่สูญเสียที่หลอดไฟ $P_2 = P_3$ แต่มากกว่า $P_1$ เท่ากับ $2\\text{ วัตต์}$",
        "กำลังไฟฟ้าที่สูญเสียที่หลอดไฟ $P_2 = P_3$ แต่น้อยกว่า $P_1$ เท่ากับ $2\\text{ วัตต์}$",
        "กำลังไฟฟ้าที่สูญเสียที่หลอดไฟ $P_2 = P_3$ แต่น้อยกว่า $P_1$ เท่ากับ $4\\text{ วัตต์}$",
        "กำลังไฟฟ้าที่สูญเสียที่หลอดไฟ $P_1 > P_2 > P_3$"
      ],
      correctAnswer: 3,
      keyFormulas: [
        "$R = \\dfrac{V^2}{P}$",
        "$P = \\dfrac{V^2}{R}$"
      ],
      quickExplanation: "ความต้านทานแต่ละหลอด $R = \\frac{12^2}{6} = 24\\ \\Omega$ หลอด 2 ขนาน 3 ได้ $12\\ \\Omega$ แบ่งแรงดันได้ $V_1 = 8\\text{ V}$ และ $V_2 = V_3 = 4\\text{ V}$ จะได้ $P_1 = \\frac{64}{24} = \\frac{8}{3}\\text{ W}$ และ $P_2 = P_3 = \\frac{16}{24} = \\frac{2}{3}\\text{ W}$ ต่างกัน $\\frac{8}{3} - \\frac{2}{3} = 2\\text{ W}$"
    },
    {
      number: 19,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "ไฟฟ้าและแม่เหล็ก",
      subtopic: "ไฟฟ้ากระแสสลับ",
      difficulty: "พื้นฐาน",
      hasDiagram: true,
      videoDriveId: "1rlQc_j8bY-xBKcNqY4MaQwWEC3jnWJRk",
      solutionDriveId: "15zuOGYh1FNx7mgrKthcQvLTlr_3xFzRw",
      promptHtml: `
        <p>เมื่อต่อตัวต้านทานค่าหนึ่งเข้ากับแหล่งกำเนิดไฟฟ้ากระแสสลับ ได้กราฟความสัมพันธ์ระหว่างกระแสไฟฟ้าที่ผ่านตัวต้านทาน ($i$) และความต่างศักย์ระหว่างปลายของตัวต้านทาน ($v$) กับเวลา ($t$) ดังรูป ตัวต้านทานมีค่าเท่าใดและกำลังไฟฟ้าที่สูญเสียที่ตัวต้านทานมีค่าเท่าใด</p>
      `,
      choices: [
        "$0.5\\text{ โอห์ม}$ และ $25\\text{ วัตต์}$",
        "$0.5\\text{ โอห์ม}$ และ $50\\text{ วัตต์}$",
        "$2.0\\text{ โอห์ม}$ และ $25\\text{ วัตต์}$",
        "$2.0\\text{ โอห์ม}$ และ $50\\text{ วัตต์}$",
        "$2.5\\text{ โอห์ม}$ และ $25\\text{ วัตต์}$"
      ],
      correctAnswer: 3,
      keyFormulas: [
        "$R = \\dfrac{V_{\\max}}{I_{\\max}}$",
        "$P = V_{\\text{rms}} I_{\\text{rms}} = \\dfrac{V_{\\max} I_{\\max}}{2}$"
      ],
      quickExplanation: "จากกราฟ $V_{\\max} = 10\\text{ V}, I_{\\max} = 5\\text{ A}$ ได้ $R = \\frac{10}{5} = 2.0\\ \\Omega$ และกำลังเฉลี่ย $P = \\frac{10 \\times 5}{2} = 25\\text{ W}$"
    },
    {
      number: 20,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "ไฟฟ้าและแม่เหล็ก",
      subtopic: "การเคลื่อนที่ของประจุในสนามแม่เหล็ก",
      difficulty: "พื้นฐาน",
      hasDiagram: true,
      videoDriveId: "1PP1AcMwAmhS7AD7itEaZMCC4LVfp4ocK",
      solutionDriveId: "1fhaU-1_V0s8DTuQGqpB-Y4t4VxETSf91",
      promptHtml: `
        <p>พิจารณาอนุภาค $A, B$ และ $C$ เคลื่อนที่เข้าไปใน<strong>สนามแม่เหล็ก $B$ ที่มีทิศพุ่งเข้า</strong>และตั้งฉากกับระนาบของกระดาษ (แทนด้วย $\\times$) <strong>ด้วยความเร็วขนาดเท่ากัน</strong> อนุภาคทั้งสามเคลื่อนที่ ดังรูป ข้อใด <strong><u>ไม่</u></strong> ถูกต้อง</p>
      `,
      choices: [
        "อนุภาค $A$ ไม่มีประจุไฟฟ้า",
        "อนุภาค $B$ และ $C$ มีประจุลบเหมือนกัน",
        "ถ้าอนุภาค $B$ และ $C$ มีค่าประจุเท่ากัน มวลของ $B$ จะมากกว่า $C$",
        "ถ้าอนุภาค $B$ และ $C$ มีค่ามวลเท่ากัน ค่าประจุไฟฟ้าของ $B$ จะมากกว่า $C$",
        "ถ้าอนุภาค $B$ และ $C$ มีค่ามวลเท่ากัน ค่าประจุไฟฟ้าของ $B$ จะน้อยกว่า $C$"
      ],
      correctAnswer: 4,
      keyFormulas: [
        "$R = \\dfrac{mv}{qB}$",
        "$\\vec{F}_B = q(\\vec{v} \\times \\vec{B})$"
      ],
      quickExplanation: "จากรูป รัศมีความโค้ง $R_B > R_C$ และจาก $R = \\frac{mv}{qB}$ หาก $m$ เท่ากัน $R$ แปรผกผันกับ $q$ ดังนั้น $q_B$ ต้อง<strong>น้อยกว่า</strong> $q_C$ ข้อ 4 จึงไม่ถูกต้อง"
    },
    {
      number: 21,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "สมบัติสสารและความร้อน",
      subtopic: "พลศาสตร์ของไหลและโพรเจกไทล์",
      difficulty: "ปานกลาง",
      hasDiagram: true,
      videoDriveId: "1lobSXm3VB95vufyf76NOC3OOgte0kbEx",
      solutionDriveId: "1asPooCCSaEKeg3bFgVK1Nw0LzLM8B7FQ",
      promptHtml: `
        <p>ระดับน้ำในถังเปิดใบใหญ่อยู่<strong>สูงจากพื้น $h$</strong> ที่ก้นถังมีรูเล็กๆ ที่น้ำพุ่งออกจากรูทำมุม <strong>$\\theta$ กับแนวดิ่ง</strong> ลำน้ำจะพุ่งขึ้นได้สูงสุดเท่าใดจากพื้นระดับ</p>
      `,
      choices: [
        "$h\\sin^2\\theta$",
        "$h\\cos^2\\theta$",
        "$4h\\cos\\theta\\sin\\theta$",
        "$2h\\cos\\theta\\sin\\theta$",
        "$h\\cos\\theta\\sin\\theta$"
      ],
      correctAnswer: 2,
      keyFormulas: [
        "$v = \\sqrt{2gh}$",
        "$H_{\\max} = \\dfrac{u_y^2}{2g}$"
      ],
      quickExplanation: "อัตราเร็วที่พุ่งออกจากรูคือ $v = \\sqrt{2gh}$ ทำมุม $\\theta$ กับแนวดิ่ง ดังนั้นความเร็วแนวดิ่ง $u_y = v\\cos\\theta$ พุ่งขึ้นสูงสุด $H_{\\max} = \\frac{(v\\cos\\theta)^2}{2g} = \\frac{2gh\\cos^2\\theta}{2g} = h\\cos^2\\theta$"
    },
    {
      number: 22,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "สมบัติสสารและความร้อน",
      subtopic: "ความร้อนและการเปลี่ยนสถานะ",
      difficulty: "พื้นฐาน",
      hasDiagram: true,
      videoDriveId: "1hhw1QcjxWK8wU-fJyX3kDCSNWqB8ymsS",
      solutionDriveId: "1ojhPGfxQot8UWUiUs9Tg-iCcS955MpyX",
      promptHtml: `
        <p>เมื่อให้ความร้อนแก่ของแข็งบริสุทธิ์ชนิดหนึ่ง<strong>มวล $1\\text{ กิโลกรัม}$</strong> ในอัตราคงตัว ของแข็งนี้จะเปลี่ยนสถานะเป็นของเหลวและแก๊ส ตามลำดับ ดังแสดงในรูปกราฟ จงพิจารณาข้อความต่อไปนี้ว่าข้อใดถูกต้อง</p>
      `,
      choices: [
        "ความร้อนแฝงของการกลายเป็นไอมีค่าเป็น $2$ เท่าของความร้อนแฝงการหลอมเหลว",
        "ความร้อนจำเพาะช่วง $C$ มีค่าเป็น $2$ เท่าของความร้อนจำเพาะช่วง $A$",
        "ความร้อนแฝงของการกลายเป็นไอมีค่าเป็น $2.5$ เท่าของความร้อนแฝงของการหลอมเหลว",
        "ความร้อนจำเพาะช่วง $C$ มีค่าเป็น $2.5$ เท่าของความร้อนจำเพาะช่วง $A$",
        "$A, B, C$ มีช่วงเวลาเท่ากัน ช่วง $C$ จะได้รับความร้อนมากที่สุด"
      ],
      correctAnswer: 3,
      keyFormulas: [
        "$Q = P\\Delta t = mc\\Delta T$",
        "$Q = P\\Delta t = mL$"
      ],
      quickExplanation: "อัตราการให้ความร้อนคงตัวทำให้ $Q \\propto \\Delta t$ ช่วงหลอมเหลว ($B$) ใช้เวลา $50 - 30 = 20\\text{ นาที}$ ส่วนช่วงกลายเป็นไอ ($D$) ใช้เวลา $120 - 70 = 50\\text{ นาที}$ ดังนั้น $\\frac{L_v}{L_f} = \\frac{50}{20} = 2.5$ เท่า"
    },
    {
      number: 23,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "สมบัติสสารและความร้อน",
      subtopic: "แก๊สอุดมคติ",
      difficulty: "พื้นฐาน",
      videoDriveId: "1kka9PuwUcPIw-7Whcs2k23imUXVadC_C",
      solutionDriveId: "183Tw26qwntWGkc4dx62Xs9M8S8n7RmbC",
      promptHtml: `
        <p>ภาชนะที่มี<strong>ปริมาตร $4.15\\text{ ลูกบาศก์เมตร}$</strong> บรรจุแก๊สที่มี<strong>ความดัน $6 \\times 10^4\\text{ นิวตันต่อตารางเมตร}$ ที่อุณหภูมิ $27\\text{ องศาเซลเซียส}$</strong> ถ้าปล่อยให้แก๊สนี้รั่วออกจากภาชนะจนความดันเหลือ $1$ ใน $4$ ของความดันเดิม และอุณหภูมิเท่าเดิม แก๊สนี้รั่วออกไปกี่โมล</p>
      `,
      choices: ["$55$", "$65$", "$75$", "$85$", "$95$"],
      correctAnswer: 3,
      keyFormulas: [
        "$PV = nRT$",
        "$T(\\text{K}) = t(^\\circ\\text{C}) + 273$"
      ],
      quickExplanation: "จำนวนโมลเริ่มต้น $n_1 = \\frac{(6\\times 10^4)(4.15)}{8.3 \\times 300} = 100\\text{ mol}$ เมื่อความดันเหลือ $\\frac{1}{4}$ แปลว่าแก๊สเหลือ $25\\text{ mol}$ จึงรั่วออกไป $100 - 25 = 75\\text{ โมล}$"
    },
    {
      number: 24,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "ฟิสิกส์แผนใหม่",
      subtopic: "ปรากฏการณ์โฟโตอิเล็กทริก",
      difficulty: "พื้นฐาน",
      videoDriveId: "1WlsYH4ctBkZAOjDllTKE2cCmGzOmVJge",
      solutionDriveId: "1yUXDZBH0SHqG75WEJcSe32UvcKliaMFn",
      promptHtml: `
        <p>ในการศึกษาปรากฏการณ์โฟโตอิเล็กทริกพบว่า เมื่อใช้แสงที่มี<strong>พลังงาน $2.3\\text{ eV}$</strong> ฉายไปยังแผ่นโลหะตัวอย่าง จะต้องใช้<strong>ความต่างศักย์หยุดยั้ง $0.2\\text{ V}$</strong> ถ้าเปลี่ยนเป็นใช้แสงที่มี<strong>พลังงาน $3.0\\text{ eV}$</strong> จะต้องใช้ความต่างศักย์หยุดยั้งเท่าใด</p>
      `,
      choices: ["$0.30\\text{ V}$", "$0.50\\text{ V}$", "$0.60\\text{ V}$", "$0.70\\text{ V}$", "$0.90\\text{ V}$"],
      correctAnswer: 5,
      keyFormulas: [
        "$E = W + eV_s$"
      ],
      quickExplanation: "หาฟังก์ชันงานจากครั้งแรก: $2.3 = W + 0.2 \\Rightarrow W = 2.1\\text{ eV}$ แทนในครั้งที่สอง: $3.0 = 2.1 + eV_{s2} \\Rightarrow V_{s2} = 0.90\\text{ V}$"
    },
    {
      number: 25,
      part: 1,
      type: "mcq",
      points: 3,
      topic: "ฟิสิกส์แผนใหม่",
      subtopic: "ปฏิกิริยานิวเคลียร์",
      difficulty: "พื้นฐาน",
      videoDriveId: "1PqvyWaFK8sRoNIdjeE-iAkTjheg6OXZX",
      solutionDriveId: "1j0CVyOjNvY3Ekf2ya9AS8pz-xtxyAsjm",
      promptHtml: `
        <p>ปฏิกิริยานิวเคลียร์หนึ่ง เขียนแทนด้วยสมการ</p>
        <p style="text-align:center;font-size:1.15rem">$$^{1}_{0}\\text{n} + {}^{235}_{92}\\text{U} \\longrightarrow A + {}^{92}_{36}\\text{Kr} + 3\\,{}^{1}_{0}\\text{n}$$</p>
        <p>ปฏิกิริยานิวเคลียร์นี้ เป็นปฏิกิริยานิวเคลียร์ชนิดใด และนิวเคลียส $A$ มีจำนวนนิวตรอนเท่าใด</p>
      `,
      choices: [
        "ฟิชชัน และ $95$",
        "ฟิชชัน และ $85$",
        "ฟิวชัน และ $95$",
        "ฟิวชัน และ $85$",
        "ฟิวชัน และ $56$"
      ],
      correctAnswer: 2,
      keyFormulas: [
        "อนุรักษ์เลขมวล ($\\Sigma A$) และเลขอะตอม ($\\Sigma Z$)",
        "$N = A - Z$"
      ],
      quickExplanation: "นิวเคลียสหนักแตกตัวคือ <strong>ฟิชชัน</strong> เลขมวลของ $A = (1 + 235) - (92 + 3) = 141$ เลขอะตอมของ $A = 92 - 36 = 56$ จำนวนนิวตรอน $= 141 - 56 = 85$"
    },

    // ======================= ตอนที่ 2: แบบระบายตัวเลขที่เป็นคำตอบ (ข้อ 26–30) =======================
    {
      number: 26,
      part: 2,
      type: "numeric",
      points: 5,
      topic: "กลศาสตร์",
      subtopic: "สมดุลกล (แรงปฏิกิริยา)",
      difficulty: "ปานกลาง",
      hasDiagram: true,
      videoDriveId: "1mRD4Rvbl_Nw1LJ0Q8H_6FDRvYJJmBXYS",
      solutionDriveId: "1fK85dUQH5iQX00Jn0LN7PB4xN23V0ZjF",
      promptHtml: `
        <p>ทรงกลมมวล <strong>$2\\text{ กิโลกรัม}$</strong> วางอยู่ในซอกระหว่างกำแพงกับพื้นเอียง ดังรูป จงหาผลต่างของขนาดแรงที่กำแพงกระทำต่อทรงกลมกับขนาดของแรงที่พื้นเอียงกระทำต่อทรงกลมมีค่ากี่ <strong><u>นิวตัน</u></strong></p>
      `,
      unit: "นิวตัน",
      correctAnswer: "9.8",
      acceptedAnswers: [9.8],
      tolerance: 0.05,
      keyFormulas: [
        "$N_2\\cos 37^\\circ = mg$",
        "$N_1 = N_2\\sin 37^\\circ$"
      ],
      quickExplanation: "ใช้ $g = 9.8\\text{ m/s}^2$: จาก $N_2\\left(\\frac{4}{5}\\right) = 2(9.8) \\Rightarrow N_2 = 24.5\\text{ N}$ และ $N_1 = N_2\\left(\\frac{3}{5}\\right) = 14.7\\text{ N}$ ผลต่าง $N_2 - N_1 = 24.5 - 14.7 = 9.8\\text{ N}$"
    },
    {
      number: 27,
      part: 2,
      type: "numeric",
      points: 5,
      topic: "กลศาสตร์",
      subtopic: "สนามโน้มถ่วงและการตกอิสระ",
      difficulty: "ปานกลาง",
      videoDriveId: "1tVV7oN2ZBs11H_YHSeR0O4KznAoOOhxs",
      solutionDriveId: "1GAPJZv4tAMvijcuGGjJQoO4sOv1AbYpH",
      promptHtml: `
        <p>ปล่อยวัตถุหนึ่งให้ตกในบริเวณที่มีสนามโน้มถ่วงคงตัวใกล้ผิวโลกและที่ระดับความสูงเดียวกันใกล้ผิวดาวเคราะห์ $A$ ถ้า<strong>รัศมีดาวเคราะห์ $A$ มีค่า $10$ เท่าของรัศมีโลก มวลของดาวเคราะห์ $A$ จะเป็น $4$ เท่าของมวลโลก</strong> กำหนดให้การเคลื่อนที่ของวัตถุพิจารณาเฉพาะผลจากแรงโน้มถ่วงเท่านั้น จงหาว่าเวลาในการตกของวัตถุบนดาวเคราะห์ $A$ มีค่าเป็น<strong><u>กี่เท่า</u></strong>ของบนโลก</p>
      `,
      unit: "เท่า",
      correctAnswer: "5",
      acceptedAnswers: [5],
      tolerance: 0.01,
      keyFormulas: [
        "$g = \\dfrac{GM}{R^2}$",
        "$t = \\sqrt{\\dfrac{2h}{g}}$"
      ],
      quickExplanation: "อัตราส่วนสนามโน้มถ่วง $\\frac{g_A}{g_E} = \\frac{M_A}{M_E}\\left(\\frac{R_E}{R_A}\\right)^2 = 4 \\times \\left(\\frac{1}{10}\\right)^2 = \\frac{1}{25}$ เนื่องจาก $t \\propto \\frac{1}{\\sqrt{g}}$ ดังนั้น $\\frac{t_A}{t_E} = \\sqrt{25} = 5$ เท่า"
    },
    {
      number: 28,
      part: 2,
      type: "numeric",
      points: 5,
      topic: "คลื่นและแสง",
      subtopic: "เสียงและปรากฏการณ์บีตส์",
      difficulty: "ปานกลาง",
      videoDriveId: "1siiHxMrVIK29E0a_S4pcazxprfzjmljg",
      solutionDriveId: "1djNrjuklAWTY5WvDS-YLI-2PHyRpbfSN",
      promptHtml: `
        <p>ส้อมเสียงสองอันให้คลื่นเสียงมี<strong>ความยาวคลื่น $2\\text{ เมตร}$ และ $2.05\\text{ เมตร}$</strong> ตามลำดับ เมื่อเคาะส้อมเสียงทั้งสองพร้อมกันทำให้เกิด<strong>บีตส์ $4\\text{ ครั้งต่อวินาที}$</strong> จงหาอัตราเร็วของคลื่นเสียงขณะนั้น ว่ามีค่ากี่ <strong><u>เมตรต่อวินาที</u></strong></p>
      `,
      unit: "เมตรต่อวินาที",
      correctAnswer: "328",
      acceptedAnswers: [328],
      tolerance: 0.1,
      keyFormulas: [
        "$f_b = |f_1 - f_2| = \\left|\\dfrac{v}{\\lambda_1} - \\dfrac{v}{\\lambda_2}\\right|$"
      ],
      quickExplanation: "แทนค่า $\\frac{v}{2} - \\frac{v}{2.05} = 4 \\Rightarrow v\\left(\\frac{0.05}{4.10}\\right) = 4 \\Rightarrow v = 4 \\times 82 = 328\\text{ m/s}$"
    },
    {
      number: 29,
      part: 2,
      type: "numeric",
      points: 5,
      topic: "สมบัติสสารและความร้อน",
      subtopic: "ของไหลและแรงพยุง",
      difficulty: "พื้นฐาน",
      hasDiagram: true,
      videoDriveId: "1FVKTTxPUOsRsByWFPT7F8rq7YURMkWQH",
      solutionDriveId: "1Aj6jqZHIqqBz6RkSTBwR8nhAaYGBObq-",
      promptHtml: `
        <p>วัตถุรูปทรงกระบอกมี<strong>พื้นที่หน้าตัด $a$ ยาว $L$</strong> นำไปแทนที่ในของเหลว $A$ และ $B$ ปรากฏว่าวัตถุตั้งตรงในแนวดิ่ง ดังรูป ของเหลว $A$ มีความหนาแน่นเป็นกี่เท่าของของเหลว $B$</p>
      `,
      unit: "เท่า",
      correctAnswer: "1.2",
      acceptedAnswers: [1.2],
      tolerance: 0.01,
      keyFormulas: [
        "$F_B = \\rho_{\\text{เหลว}} V_{\\text{จม}} g = mg$"
      ],
      quickExplanation: "วัตถุเดียวกันลอยในของเหลวทั้งสอง แรงพยุงเท่ากับน้ำหนักจึงเท่ากัน: $\\rho_A \\left(\\frac{2L}{3}\\right) = \\rho_B \\left(\\frac{4L}{5}\\right) \\Rightarrow \\frac{\\rho_A}{\\rho_B} = \\frac{4/5}{2/3} = \\frac{6}{5} = 1.2$ เท่า"
    },
    {
      number: 30,
      part: 2,
      type: "numeric",
      points: 5,
      topic: "สมบัติสสารและความร้อน",
      subtopic: "ทฤษฎีจลน์ของแก๊ส",
      difficulty: "ปานกลาง",
      videoDriveId: "1O_wLSYLnaU5PM5lT8n4VpBfa46q4iFbA",
      solutionDriveId: "1VDWyjwXvFDGQJFRYF7N9T321sBgzezBT",
      promptHtml: `
        <p>แก๊สอุดมคติชนิดหนึ่งบรรจุในกระบอกสูบ ที่มีลูกสูบเลื่อนได้โดยแก๊สไม่รั่ว เมื่อทำให้ความหนาแน่นของแก๊สเพิ่มขึ้นจากเดิมเป็นสองเท่า โดยความดันของแก๊สคงที่ อัตราเร็วเฉลี่ยของอนุภาคแก๊สจะต้องเปลี่ยนไปเป็นกี่เท่าของเดิม</p>
      `,
      unit: "เท่า",
      correctAnswer: "0.707",
      acceptedAnswers: [0.707, 0.71, 0.7],
      tolerance: 0.015,
      keyFormulas: [
        "$v_{\\text{rms}} = \\sqrt{\\dfrac{3P}{\\rho}}$"
      ],
      quickExplanation: "เมื่อ $P$ คงที่ $v_{\\text{rms}} \\propto \\frac{1}{\\sqrt{\\rho}}$ ดังนั้นเมื่อ $\\rho_2 = 2\\rho_1$ จะได้ $\\frac{v_2}{v_1} = \\sqrt{\\frac{\\rho_1}{\\rho_2}} = \\frac{1}{\\sqrt{2}} \\approx 0.707$ เท่า (หรือ $0.7$ เมื่อใช้ $\\sqrt{2} = 1.4$)"
    }
  ]
};
