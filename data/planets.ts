export interface PlanetData {
    name: string;
    color: string;
    size: number;
    distance: number;
    speed: number;
    description: string;
    texture?: string;
    ring?: boolean;
    realSize: string;
    temperature: string;
    orbitPeriod: string;
}

export const planets: PlanetData[] = [
    {
        name: "ดาวพุธ",
        color: "#b5a7a7",
        size: 0.8,
        distance: 10,
        speed: 0.8,
        description: "ดาวเคราะห์ที่เล็กที่สุดในระบบสุริยะและอยู่ใกล้ดวงอาทิตย์ที่สุด เต็มไปด้วยหลุมอุกกาบาตคล้ายดวงจันทร์",
        realSize: "4,880 กม.",
        temperature: "167°C",
        orbitPeriod: "88 วัน"
    },
    {
        name: "ดาวศุกร์",
        color: "#e3bb76",
        size: 1.5,
        distance: 15,
        speed: 0.6,
        description: "ดาวเคราะห์ลำดับที่สองจากดวงอาทิตย์ มีบรรยากาศหนาแน่นที่กักเก็บความร้อน เป็นดาวที่ร้อนที่สุดในระบบสุริยะ",
        realSize: "12,104 กม.",
        temperature: "464°C",
        orbitPeriod: "225 วัน"
    },
    {
        name: "โลก",
        color: "#2233ff",
        size: 1.6,
        distance: 20,
        speed: 0.5,
        description: "ดาวเคราะห์บ้านเกิดของเรา เป็นดาวเคราะห์เพียงดวงเดียวที่ทราบว่ามีสิ่งมีชีวิตอาศัยอยู่",
        realSize: "12,742 กม.",
        temperature: "15°C",
        orbitPeriod: "365 วัน"
    },
    {
        name: "ดาวอังคาร",
        color: "#c94c4c",
        size: 1.2,
        distance: 25,
        speed: 0.4,
        description: "ดาวเคราะห์สีแดง เต็มไปด้วยฝุ่น พายุทราย และภูเขาไฟที่ดับแล้ว เคยเชื่อว่าอาจมีน้ำในอดีต",
        realSize: "6,779 กม.",
        temperature: "-65°C",
        orbitPeriod: "687 วัน"
    },
    {
        name: "ดาวพฤหัสบดี",
        color: "#d8ca9d",
        size: 3.5,
        distance: 35,
        speed: 0.2,
        description: "ดาวเคราะห์ที่ใหญ่ที่สุดในระบบสุริยะ เป็นดาวแก๊สยักษ์ที่มีจุดแดงใหญ่ (พายุหมุนขนาดมหึมา)",
        realSize: "139,820 กม.",
        temperature: "-110°C",
        orbitPeriod: "12 ปี"
    },
    {
        name: "ดาวเสาร์",
        color: "#f4d03f",
        size: 3,
        distance: 45,
        speed: 0.15,
        description: "ดาวเคราะห์ที่มีวงแหวนน้ำแข็งสวยงามโดดเด่น เป็นดาวแก๊สยักษ์ลำดับที่สองรองจากดาวพฤหัสบดี",
        ring: true,
        realSize: "116,460 กม.",
        temperature: "-140°C",
        orbitPeriod: "29 ปี"
    },
    {
        name: "ดาวยูเรนัส",
        color: "#a6dcef",
        size: 2.2,
        distance: 55,
        speed: 0.1,
        description: "ดาวน้ำแข็งยักษ์ที่มีสีฟ้าเขียวจากการมีก๊าซมีเทน หมุนรอบตัวเองในแนวตะแคงข้าง",
        realSize: "50,724 กม.",
        temperature: "-195°C",
        orbitPeriod: "84 ปี"
    },
    {
        name: "ดาวเนปจูน",
        color: "#4b70dd",
        size: 2.1,
        distance: 65,
        speed: 0.08,
        description: "ดาวเคราะห์ที่อยู่ไกลที่สุด เป็นดาวน้ำแข็งยักษ์สีน้ำเงินเข้ม มีกระแสลมที่รุนแรงและหนาวเย็นจัด",
        realSize: "49,244 กม.",
        temperature: "-200°C",
        orbitPeriod: "165 ปี"
    },
];
