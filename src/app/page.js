
import Hero from "@/components/Hero";
import SkillCard from "@/components/SkillCard";
import Kartu from "@/components/Kartu";

// DATA KEAHLIAN
const skills = [
  { nama: "HTML", level: "Menengah" },
  { nama: "CSS", level: "Menengah" },
  { nama: "Git dan GitHub", level: "Dasar" },
  { nama: "Desain poster dengan Canva", level: "Mahir" },
  { nama: "JavaScript", level: "Dasar" },
];

// DATA HOBI
const hobi = [
  "Menggambar",
  "Menonton anime",
  "Bermain Voli"
];

// DATA CITA-CITA
const rencana = [
  "Menuntaskan Kelas Industri UBIG sampai Semester 4",
  "Magang di perusahaan teknologi",
  "Bekerja sebagai Web Developer",
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">

      {/* HERO */}
      <Hero
        nama="Marvell Rizky Novandro"
        tagline="Siswa kelas X SMK, calon Junior Web Developer di Kelas Industri UBIG."
      />

      {/* TENTANG SAYA */}
      <div className="mt-10">
        <Kartu judul="Tentang Saya">
          <p className="leading-relaxed text-gray-700">
            Saya tinggal di Malang dan senang mencoba hal baru di dunia teknologi. Saya ingin bisa membuat website yang bermanfaat untuk sekolah dan UMKM di sekitar rumah.
          </p>
        </Kartu>
      </div>

      {/* HOBI DAN CITA-CITA */}
      <div className="mt-6 grid gap-6 md:grid-cols-2">

        {/* HOBI */}
        <Kartu judul="Hobi">
          <ul className="list-disc space-y-2 pl-5 text-gray-700">
            {hobi.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Kartu>

        {/* CITA-CITA */}
        <Kartu judul="Cita-cita">
          <p className="text-gray-700">
            Menjadi <strong>Full Stack Web Developer</strong>.
            Langkah yang saya rencanakan:
          </p>

          <ol className="mt-3 list-decimal space-y-2 pl-5 text-gray-700">
            {rencana.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </Kartu>

      </div>

      {/* KEAHLIAN */}
      <section className="mt-10">
        <h2 className="mb-4 text-2xl font-bold text-utama">
          Keahlian
        </h2>

        <div className="grid gap-4 md:grid-cols-3">
          {skills.map((skill) => (
            <SkillCard
              key={skill.nama}
              nama={skill.nama}
              level={skill.level}
            />
          ))}
        </div>
      </section>

    </main>
  );
}
