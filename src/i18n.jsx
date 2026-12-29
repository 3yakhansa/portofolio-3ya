// Two languages: the English text in the code is the key, and `ID` holds the Indonesian version.
// Text with no entry (names, tools, certificate titles) stays as it is.
import { createContext, useContext, useEffect, useState } from 'react'

const ID = {
  // Apps, windows and desktop
  'Welcome': 'Beranda', 'Projects': 'Project', 'About': 'Tentang', 'About me': 'Tentang saya', 'Skills': 'Skill',
  'Skills and certificates': 'Skill dan Sertifikat', 'Experience': 'Pengalaman', 'Contact': 'Kontak', "Let's connect": 'Mari Berkoneksi',
  'Language': 'Bahasa', 'Choose a language': 'Pilih bahasa', 'Minimize': 'Minimize', 'Maximize': 'Maximize', 'Restore': 'Restore', 'Close': 'Tutup', 'Lock': 'Kunci',
  // Welcome
  "Hi, I'm Triya!": 'Hai, saya Triya!', 'Nice to meet you.': '',
  "My name is Triya Khairun Nisa, an Informatics student who enjoys building websites and AI services. I'm open to internships.": 'Saya Triya Khairun Nisa, mahasiswa Informatika yang suka membangun website dan layanan AI. Saat ini saya terbuka untuk kesempatan internship.',
  'Explore my work': 'Lihat project saya', 'Contact me': 'Hubungi saya', 'Download CV': 'Unduh CV', 'Blue buddy avatar': 'Avatar biru',
  // About
  "I'm Triya Khairun Nisa, and I'm still learning. That's the part I enjoy.": 'Saya Triya Khairun Nisa, dan saya masih terus belajar. Justru itu bagian yang paling seru.',
  "I'm an Informatics student at Mulawarman University. I enjoy building websites and exploring technology, and I like learning new things through projects and teamwork.": 'Saya mahasiswa Informatika di Universitas Mulawarman. Saya suka membangun website dan eksplorasi teknologi, serta senang belajar hal baru lewat project dan kerja tim.',
  'University': 'Universitas', 'GPA': 'IPK', '3.81': '3,81', 'Focus': 'Fokus', 'AI & Web Development': 'AI & Web Development', 'Based in': 'Domisili',
  'Open for internships': 'Terbuka untuk internship',
  "What I'm learning now": 'Yang sedang saya pelajari',
  'Generative AI and machine learning': 'Generative AI dan machine learning', 'through the Asah cohort led by Dicoding': 'lewat program Asah dari Dicoding',
  'Prompt engineering and software development': 'Prompt engineering dan software development', 'and practising them in team projects': 'sekaligus mempraktikkannya di project tim',
  'English and German': 'Bahasa Inggris dan Jerman', 'Intermediate English and A2 German, with Goethe-Zertifikat A2': 'Inggris menengah dan Jerman A2, dengan Sertifikat Goethe A2',
  // Skills
  'Certificates': 'Sertifikat', 'Programming': 'Programming', 'Design': 'Desain', 'Teamwork': 'Teamwork', 'Languages': 'Bahasa',
  'Leadership': 'Leadership', 'Communication': 'Komunikasi', 'Coordination': 'Koordinasi', 'Web Development': 'Web Development',
  'Indonesian (native)': 'Indonesia (bahasa ibu)', 'English (limited working)': 'Inggris (limited working)', 'German (A2)': 'Jerman (A2)',
  // Experience
  "I'm open to internship opportunities.": 'Saya terbuka untuk peluang internship. Yuk, ngobrol!',
  'Where I have been learning, teaching and creating.': 'Perjalanan saya dalam belajar, mengajar, dan berkarya.',
  'Aug 2026 – Present': 'Agu 2026 – Sekarang', 'Jul 2026 – Present': 'Jul 2026 – Sekarang', 'Aug – Dec 2025': 'Agu – Des 2025',
  'Generative AI Engineer Cohort': 'Peserta Generative AI Engineer', 'Asah led by Dicoding': 'Asah bersama Dicoding',
  'Owned the AI service in a capstone team, alongside structured training in Generative AI and Machine Learning.': 'Bertanggung jawab atas layanan AI di tim capstone, sambil mengikuti training terstruktur Generative AI dan Machine Learning.',
  'Media Staff': 'Staf Media', 'ASCII, Mulawarman University': 'ASCII, Universitas Mulawarman',
  'Design visual content and event documentation with Figma, Canva and Affinity.': 'Membuat konten visual dan dokumentasi acara dengan Figma, Canva, dan Affinity.',
  'Lab Assistant Coordinator': 'Koordinator Asisten Lab', 'Advanced Algorithms and Programming': 'Algoritma dan Pemrograman Lanjut',
  'Coordinated 6 assistants across 6 practicum classes.': 'Mengoordinasikan 6 asisten di 6 kelas praktikum.',
  'Laboratory Assistant': 'Asisten Laboratorium', 'Basic Algorithms and Programming': 'Dasar Algoritma dan Pemrograman',
  'Mentored 20 students in 2 weekly classes and improved practicum modules.': 'Mendampingi 20 mahasiswa di 2 kelas setiap minggu dan menyempurnakan modul praktikum.',
  // Projects
  'Selected projects': 'Project Pilihan', 'Hover, tap or focus a card to look through its screenshots.': 'Arahkan kursor atau tap kartunya untuk melihat screenshot.',
  'Project details': 'Detail project', 'Hardest challenge': 'Tantangan terbesar', 'Full size': 'Ukuran penuh',
  'Trust & Sons: AI Mockup and Sales Summary Service': 'Trust & Sons: Layanan AI Mockup dan Sales Summary',
  'AI Engineer, capstone team project for a small fashion business': 'AI Engineer, project tim capstone untuk bisnis fashion kecil',
  'Built a product mockup generator using Qwen-Image-Edit-2509, FLUX.2 Klein 4B and rembg, at about 20 seconds per mockup.': 'Membangun product mockup generator dengan Qwen-Image-Edit-2509, FLUX.2 Klein 4B, dan rembg, sekitar 20 detik per mockup.',
  'Built daily sales summaries: Python computes the metrics, Gemini writes the narrative, with a template fallback.': 'Membangun ringkasan penjualan harian: Python menghitung metrik, Gemini menulis narasinya, dengan template sebagai fallback.',
  'Connected the FastAPI service to an Express backend through a token-authenticated REST API.': 'Menghubungkan service FastAPI ke backend Express lewat REST API dengan autentikasi token.',
  'On a tight budget, the hardest part was making sure we had enough tokens to generate the images.': 'Dengan budget terbatas, bagian tersulit adalah memastikan token kami cukup untuk generate gambar.',
  'AI mockup and sales summaries': 'AI mockup dan sales summary',
  'AI services that turn raw product photos into catalog mockups and write daily sales summaries.': 'Layanan AI yang menyulap foto produk jadi mockup katalog dan menulis ringkasan penjualan.',
  '~20 s': '~20 dtk', 'Image tools': 'Image tools', 'Summaries': 'Summary',
  'AI Mockup Generator: raw product photo to catalog photo': 'AI Mockup Generator: dari foto produk mentah jadi foto katalog', 'AI daily sales summary': 'Ringkasan penjualan harian berbasis AI',
  'MBTI-Based Recommendation Website': 'Website Rekomendasi Berbasis MBTI', 'My part: the test flow and the test interface': 'Peran saya: alur tes dan tampilan bagian pengujian',
  'MBTI recommendations': 'Rekomendasi MBTI',
  'Students pick their MBTI type, take a short interest test and get major and career suggestions.': 'Siswa pilih tipe MBTI, ikut tes minat singkat, lalu dapat saran jurusan dan karier.',
  'MBTI types': 'Tipe MBTI', 'Steps': 'Langkah', 'UI + logic': 'UI + logic', 'My part': 'Peran saya',
  'Set up the test flow: pick one of 16 MBTI types, see early suggestions, take the interest test, then get the result.': 'Menyiapkan alur tes: pilih salah satu dari 16 tipe MBTI, lihat rekomendasi awal, kerjakan tes minat bakat, lalu dapatkan hasilnya.',
  'Built the interface for the testing section.': 'Membuat tampilan untuk bagian pengujian.',
  'Students who do not know their type yet can first take the free test at 16personalities.com.': 'Siswa yang belum tahu tipenya bisa ikut tes gratis di 16personalities.com terlebih dahulu.',
  'Writing questions that take only a short time to answer, so students do not lose focus.': 'Membuat soal dengan durasi pengerjaan yang singkat agar siswa tidak kehilangan fokus.',
  'The interest test is 12 short statements, each answered on a scale of 1 to 5.': 'Tes minat bakat berisi 12 pernyataan singkat yang dijawab dengan skala 1 sampai 5.',
  'Assessment Flow Logic': 'Assessment Flow Logic', 'UI Development': 'UI Development',
  'Test interface: choosing an MBTI type': 'Tampilan tes: memilih tipe MBTI', 'Result dashboard (sample data)': 'Dashboard hasil (data contoh)',
  // Project card controls
  'Previous screenshot': 'Screenshot sebelumnya', 'Next screenshot': 'Screenshot berikutnya', 'Zoom in on screenshot': 'Zoom in screenshot', 'Zoom in': 'Zoom in', 'Zoom out': 'Zoom out', 'Show screenshot': 'Tampilkan screenshot',
}

const Lang = createContext({ lang: 'en', setLang: () => {}, t: (s) => s })
export const useLang = () => useContext(Lang)

export function LangProvider({ children }) {
  // The server renders English; a saved choice is applied once the page is running.
  const [lang, set] = useState('en')
  useEffect(() => {
    try { if (localStorage.getItem('lang') === 'id') set('id') } catch { /* storage is blocked */ }
  }, [])
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  const setLang = (next) => {
    set(next)
    try { localStorage.setItem('lang', next) } catch { /* the choice lasts for this visit only */ }
    // The lock screen is plain HTML, so it is told separately.
    dispatchEvent(new CustomEvent('langchange', { detail: next }))
  }
  const t = (s) => (lang === 'id' ? ID[s] ?? s : s)
  return <Lang.Provider value={{ lang, setLang, t }}>{children}</Lang.Provider>
}
