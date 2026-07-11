const TRIP = {
  title: "ไปส่องไทเป",
  subtitle: "Taiwan · 25–29 Jul 2026",
  days: [
    {
      id: 1, label: "Day 1", sub: "เสาร์ 25 Jul",
      outfit: "เสื้อบาง กางเกงสบาย รองเท้าผ้าใบ เดินวัด+ตลาดเยอะ",
      stops: [
        { time: "08:00", name: "Sihai Soy Milk", lat: 25.0504, lng: 121.5198, comment: "นมถั่วเหลืองร้อน+ปาท่องโก๋ เปิดทริปแบบคนไทเป", tags: [] },
        { time: "09:00", name: "Lungshan Temple", lat: 25.0373, lng: 121.4999, comment: "แสงเช้าทะลุควันธูป บรรยากาศขลังที่สุดของวัน", tags: ["photo"], photo: "https://upload.wikimedia.org/wikipedia/commons/8/8d/2012-07-04_Bangka_Lungshan_Temple.jpg", credit: "Wikimedia Commons" },
        { time: "10:00", name: "Bopiliao Historical Block", lat: 25.0368, lng: 121.5022, comment: "ตึกแดงสมัยชิง มุมฟิล์มวินเทจ คนน้อย", tags: ["photo"] },
        { time: "11:00", name: "Taipei Tianhou Temple", lat: 25.0428, lng: 121.5063, comment: "วัดเล็กกลางย่าน เงียบกว่า Lungshan", tags: [] },
        { time: "11:30", name: "Wan Nian Building", lat: 25.0435, lng: 121.5059, comment: "ตึกของเล่นวินเทจ ป้ายนีออนเก๋ ของสะสมเพียบ", tags: ["photo"] },
        { time: "13:00", name: "Mammy Pancake", lat: 25.0427, lng: 121.5080, comment: "ขนมปังไข่ฮ่องกง กรอบนอกนุ่มใน", tags: [] },
        { time: "14:00", name: "เช็กอิน Airbnb", lat: 25.0428, lng: 121.5071, comment: "วางกระเป๋า พักก่อนออกรอบเย็น", tags: [] },
        { time: "18:00", name: "50 Lan", lat: 25.0418, lng: 121.5071, comment: "ชาไข่มุกต้นกำเนิด ราคาเบาๆ", tags: [] },
        { time: "19:30", name: "Chin Hua Jiao Hotpot", lat: 25.0436, lng: 121.5575, comment: "ชาบูดังของย่าน Da'an จองล่วงหน้า ห่างจาก Ximen ~20 นาที", tags: ["must"] }
      ]
    },
    {
      id: 2, label: "Day 2", sub: "อาทิตย์ 26 Jul",
      outfit: "ชุดเบาที่สุดของทริป วันนี้เดินเยอะสุด พกหมวก/พัดมือ",
      stops: [
        { time: "08:00", name: "Taipei Fish Market", lat: 25.0667, lng: 121.5367, comment: "ซาชิมิเช้าสด ราคาดีกว่าตอนเที่ยง", tags: [] },
        { time: "09:00", name: "Dihua Old Street", lat: 25.0581, lng: 121.5098, comment: "ตึกแถวพาสเทลสไตล์ญี่ปุ่น สาย retro ห้ามพลาด", tags: ["photo"], photo: "https://upload.wikimedia.org/wikipedia/commons/a/a3/Buildings_along_Dihua_Street_07.23_(2).jpg", credit: "Wikimedia Commons" },
        { time: "09:45", name: "Xiahai City God Temple", lat: 25.0556, lng: 121.5102, comment: "วัดเทพจับคู่ คนมาขอพรความรัก เล็กแต่หนาแน่น", tags: [] },
        { time: "11:00", name: "National Palace Museum", lat: 25.1024, lng: 121.5485, comment: "หยกผักกาดของจริงอยู่ที่นี่ ไม่ใช่ที่ CKS", tags: ["must"], photo: "https://upload.wikimedia.org/wikipedia/commons/b/b4/NationalPalace_MuseumFrontView.jpg", credit: "Wikimedia Commons" },
        { time: "13:05", name: "Hang Zhou Xiao Long Bao (Da'an)", lat: 25.0474, lng: 121.5167, comment: "ติ่มซำแสนอร่อย ไม่ต้องเดินไกล รอไม่นาน", tags: [] },
        { time: "14:15", name: "CKS Memorial Hall", lat: 25.0355, lng: 121.5202, comment: "ตึกขาวหลังคาฟ้า ถ่ายจากมุมล่างสวยที่สุด", tags: ["photo"], photo: "https://upload.wikimedia.org/wikipedia/commons/d/d2/Chiang_Kai-shek_memorial_amk.jpg", credit: "Wikimedia Commons (Featured Picture)" },
        { time: "15:15", name: "National Taiwan Museum", lat: 25.0428, lng: 121.5151, comment: "ไดโนเสาร์+ประวัติศาสตร์ ติดกับ CKS เดินถึง", tags: [] },
        { time: "16:30", name: "Summer Savage", lat: 25.0612, lng: 121.5326, comment: "บาร์กาแฟยืนชิค ปิดเร็ววันอาทิตย์ 17:00", tags: [] },
        { time: "17:30", name: "Raohe Night Market", lat: 25.0509, lng: 121.5775, comment: "ของกินดัง คนน้อยกว่า Shilin มาก", tags: [] }
      ]
    },
    {
      id: 3, label: "Day 3", sub: "จันทร์ 27 Jul",
      outfit: "วันคาเฟ่ ใส่สีพาสเทลให้เข้ากับร้าน เดินไม่เยอะ ใส่ได้เต็มที่",
      stops: [
        { time: "09:30", name: "Taipei 101 (ฐาน/Mall)", lat: 25.0340, lng: 121.5645, comment: "ไม่ขึ้นข้างบน เดินช้อปฐานตึกพอ ประหยัดเวลา", tags: [], photo: "https://upload.wikimedia.org/wikipedia/commons/c/c3/101_Tower_(Taipei),_2005.jpg", credit: "Wikimedia Commons" },
        { time: "10:30", name: "Sun Yat-sen Memorial Hall", lat: 25.0400, lng: 121.5602, comment: "สระน้ำสะท้อนภาพ 101 สวยมาก (ตัวอาคารปิดปรับปรุง)", tags: ["photo"] },
        { time: "11:15", name: "Songshan Cultural Park", lat: 25.0438, lng: 121.5606, comment: "โรงบุหรี่เก่าสไตล์ญี่ปุ่น มุมสวยทุกซอก", tags: ["photo"] },
        { time: "13:00", name: "Tsushihan", lat: 25.0402, lng: 121.5670, comment: "ข้าวหน้าปลาดิบ 2 แบบ แห้ง+เทซุปร้อน อร่อยมาก", tags: ["must"] },
        { time: "14:30", name: "Jiho Teaworks", lat: 25.0330, lng: 121.5297, comment: "ชาพรีเมียม cheese foam ต้องลองสักแก้ว", tags: [] },
        { time: "19:30", name: "Wulao Hotpot", lat: 25.0544, lng: 121.5224, comment: "ชาบูพรีเมียม น้ำซุปเด็ด บรรยากาศดี", tags: [] }
      ]
    },
    {
      id: 4, label: "Day 4", sub: "อังคาร 28 Jul",
      outfit: "เสื้อสีเข้ม/แดงตัดกับโคมไฟแดง รองเท้าเดินสบาย ทางลาดชัน",
      stops: [
        { time: "13:00", name: "ออกจาก Ximen", lat: 25.0428, lng: 121.5071, comment: "ออกบ่ายแบบสบายๆ ไม่ต้องรีบ", tags: [] },
        { time: "14:15", name: "Jinguashi Gold Park", lat: 25.1084, lng: 121.8559, comment: "เหมืองทองเก่า วิวภูเขา+ทะเล อากาศดี", tags: [] },
        { time: "16:15", name: "Jiufen Old Street", lat: 25.1098, lng: 121.8452, comment: "เดินตรอกแคบก่อนคนแน่น เลือกซื้อของฝาก", tags: [], photo: "https://upload.wikimedia.org/wikipedia/commons/3/30/2019-09-20_Jiufen_Old_Street.jpg", credit: "Wikimedia Commons" },
        { time: "16:30", name: "A-Mei Teahouse", lat: 25.1086, lng: 121.8436, comment: "จองที่นั่งริมหน้าต่าง รอแสงเปลี่ยน", tags: [] },
        { time: "17:30", name: "โคมไฟแดงเปิด", lat: 25.1086, lng: 121.8438, comment: "เดอะช็อตของทริป โมเมนต์ที่ทุกคนจะจำได้", tags: ["must", "photo"] }
      ]
    },
    {
      id: 5, label: "Day 5", sub: "พุธ 29 Jul",
      outfit: "ชุดสบายเดินทาง เผื่อที่กระเป๋าสำหรับของฝาก",
      stops: [
        { time: "07:30", name: "เช็กเอ้าต์ Airbnb", lat: 25.0428, lng: 121.5071, comment: "เก็บกระเป๋า กินเช้าก่อนออก", tags: [] },
        { time: "09:00", name: "ฝากกระเป๋าสนามบิน", lat: 25.0777, lng: 121.2328, comment: "ฝากที่ Taoyuan ก่อน ไม่ต้องลากตลอดวัน", tags: [] },
        { time: "10:00", name: "Daxi Puji Temple", lat: 24.8865, lng: 121.2861, comment: "วัดกวนอู บรรยากาศขลัง คนไม่แน่น", tags: [] },
        { time: "11:00", name: "Daxi Old Street", lat: 24.8852, lng: 121.2875, comment: "ตึกแถวญี่ปุ่น สวยไม่แพ้ Dihua คนน้อยกว่ามาก", tags: ["photo"] },
        { time: "12:00", name: "เต้าหู้แห้ง Daxi", lat: 24.8852, lng: 121.2876, comment: "ของขึ้นชื่อประจำเมือง ต้องลองก่อนไป", tags: ["must"] },
        { time: "14:00", name: "Xpark", lat: 25.0173, lng: 121.2142, comment: "ห้องแมงกะพรุนสวยสุด ถ่ายรูปได้เพลิน", tags: ["photo"] },
        { time: "18:00", name: "บินกลับไทย", lat: 25.0777, lng: 121.2328, comment: "จบทริปแบบอิ่มท้อง อิ่มรูป", tags: [] }
      ]
    }
  ]
};
