"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export default function Page() {
  const [open, setOpen] = useState(null)
  const toggle = (i) => setOpen(open === i ? null : i)

  return (
    <main className="min-h-screen bg-gray-50 px-3 sm:px-4 py-6 sm:py-10 font-[Inter]">
      <div className="max-w-3xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-8 sm:mb-10">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">TATA CARA PENYERAHAN AKUN</h1>
          <p className="text-sm sm:text-base text-gray-700">
            PENJUAL BERIKAN DATA AKUN KE PEMBELI
            <br />
          </p>
        </div>

        {/* ACCORDION 1 */}
        <Accordion title="Cara Pertama (Change Email Moonton)" index={1} open={open} toggle={toggle}>
          <div className="leading-relaxed text-sm sm:text-base text-gray-800 space-y-4">
            <ol className="space-y-3 list-decimal ml-5">
              <li>
                Pembeli kirim alamat email yang belum terkait dengan akun moonton lain (alamat email kosong) ke Penjual{" "}
                <strong>TANPA KATA SANDI!</strong>
              </li>

              <li>
                Penjual ganti alamat email Pembeli (<strong>WAJIB RECORD DARI PROFIL!</strong>) dengan cara:
                <ul className="list-disc ml-6 mt-2 space-y-2 text-sm sm:text-base">
                  <li>
                    Profil &gt; Pengaturan Akun &gt; Pusat Akun &gt; Ubah Alamat Email &gt; Kirim Kode (Penjual cek akun
                    Gmail yang terkait dengan Akun Moonton akan ada email berisi kode verifikasi, lalu masukkan kode
                    verifikasinya) &gt; Konfirmasi.
                  </li>
                  <li>
                    Penjual masukkan alamat email Pembeli &gt; Kirim Kode (Pembeli cek akun Gmail akan ada email berisi
                    kode verifikasi, kirimkan kode verifikasinya ke Penjual) &gt; Penjual masukkan kode verifikasi &gt;
                    Konfirmasi.
                  </li>
                </ul>
              </li>

              <p className="italic text-sm sm:text-base">
                Keterangan: apabila terkena Kontak GM,{" "}
                <strong className="italic">skip cara pertama langsung ke Cara Kedua (Take Segmail)</strong>
              </p>

              <li>
                Pembeli login Akun Moonton dengan mengklik <strong>Lupa Kata Sandi?</strong> &gt; Masukkan alamat email
                yang sudah diganti &gt; Konfirmasi.
                <p className="italic text-sm sm:text-base mt-2">
                  Keterangan: jika muncul "Terlalu banyak percobaan yang gagal. Silakan mencoba kembali nanti." ,{" "}
                  <strong className="italic">alternatif lain aktifkan Verifikasi Kedua untuk Perangkat Baru</strong>
                </p>
              </li>

              <li>
                Pembeli cek akun Gmail akan ada email berisi link ganti kata sandi Akun Moonton &gt; Klik link dan ganti
                kata sandi baru.
              </li>

              <li>
                Jika sudah ganti kata sandi, Pembeli login kembali Akun Moonton dengan memasukkan alamat email dan kata
                sandi yang sudah diganti
              </li>

              <li>
                Penjual kirim bukti record CE Moonton dan record Ganti Akun Moonton ke grup
                <h3 className="font-bold text-red-600 text-sm sm:text-base mt-2">
                  TIDAK RECORD? SIAP IKUTIN PERINTAH ADMIN JIKA ADA MASALAH!
                </h3>
              </li>
            </ol>

            <div className="font-bold space-y-2 leading-7">
              <h3 className="text-center leading-7 font-extrabold text-sm sm:text-base">DILARANG LOGIN SEBELUM CE!</h3>
              <p className="text-sm sm:text-base text-center bg-popover-foreground text-popover rounded-md mx-0 leading-7 px-4 py-3">
                JIKA PENJUAL MEMINTA UNTUK LOGIN AKUN MOONTON TERLEBIH DAHULU DAN PEMBELI SUDAH TERLANJUR LOGIN, SILAKAN
                GANTI AKUN DAN LOGIN KEMBALI MENGGUNAKAN EMAIL YANG SUDAH DIGANTI UNTUK MENGECEK APAKAH EMAIL PEMBELI
                BENAR-BENAR SUDAH DIGANTI ATAU TIDAK.
              </p>
            </div>

            <div className="font-bold space-y-2 leading-7">
              <h3 className="font-bold text-center leading-7 text-sm sm:text-base">
                ADA KENDALA APAPUN HARAP LAPOR KE GRUP
              </h3>
              <p className="text-sm sm:text-base text-center bg-popover-foreground text-popover rounded-md py-3">
                SEBAIKNYA KOMUNIKASI SEMUANYA DILAKUKAN DI GRUP.
              </p>
            </div>
          </div>
        </Accordion>

        {/* ACCORDION 2 */}
        <Accordion title="Cara Kedua (Take Segmail)" index={2} open={open} toggle={toggle}>
          <div className="leading-relaxed text-sm sm:text-base text-gray-800 space-y-4">
            <div className="italic font-semibold space-y-2">
              <div className="italic text-red-600 font-semibold">
                Cara ini hanya dilakukan apabila tidak bisa CE Moonton (kena Kontak GM)!
              </div>
              <p>Jika bisa CE Moonton, lebih baik. Tidak perlu lakukan Cara Kedua, ikuti Cara Pertama!</p>
            </div>

            <ol className="space-y-3 list-decimal ml-5">
              <li>Penjual kirim alamat email dan kata sandi Akun Moonton ke Pembeli</li>

              <li>
                Pembeli login Akun Moonton dengan memasukkan alamat email dan kata sandi Akun Moonton yang sudah
                diberikan Penjual
              </li>

              <li>
                Pembeli cek akunnya apakah sesuai atau tidak. Jika tidak sesuai, maka konfirmasi cancel di grup dengan
                alasan <strong>"akun tidak sesuai"</strong> untuk membatalkan transaksi.
              </li>

              <li>
                Jika sesuai, maka lanjut serah terima data akun Gmail yang terkait dengan Akun Moontonnya (Penjual
                pastikan tidak ada data penting selain Akun ML pada akun Gmail tersebut!).
              </li>

              <li>
                <strong>SERAH TERIMA DATA AKUN GMAIL (GOOGLE):</strong>
                <div className="bg-red-100 border-l-4 border-red-600 p-3 mt-2 rounded text-sm sm:text-base">
                  <strong className="text-red-700">
                    HINDARI RESET JARAK JAUH (PENJUAL DAN PEMBELI WAJIB LAKUKAN):
                  </strong>
                  <p className="mt-2">
                    Ke Setelan di HP kalian &gt; Cari {'"Google"'} &gt; Klik {'"Hub Pencari"'} &gt; Pastikan{" "}
                    {'"Izinkan penemuan perangkat"'} dalam keadaan <strong>NONAKTIF</strong>.
                  </p>
                </div>
                <ul className="list-disc ml-6 mt-3 space-y-2 text-sm sm:text-base">
                  <li>
                    Penjual matikan Verifikasi Login Ponsel dan Verifikasi Dua Langkah serta kosongkan Info Pribadi,
                    hapus nomor dan email pemulihan jika ada, pastikan gmail polos.
                  </li>
                  <li>
                    Penjual minta nomor telepon dan email ke Pembeli untuk ditambahkan ke dalam Nomor Telepon Pemulihan
                    dan Email Pemulihan
                    <h3 className="font-bold text-red-600 text-sm sm:text-base mt-2">
                      TIDAK TAMBAHKAN PEMULIHAN? KALAU KENON TANGGUNG JAWAB PENJUAL!
                    </h3>
                  </li>
                  <li>
                    Jika sudah tambahkan pemulihan, Penjual kirim alamat email dan kata sandi akun Gmail ke Pembeli
                    <h3 className="font-bold text-red-600 text-sm sm:text-base mt-2">
                      Pembeli pastikan alamat email Akun Moonton dan alamat email Akun Gmail yang diberikan Penjual itu
                      SAMA, beda 1 hurufpun itu sudah beda alamat emailnya, harap konfirmasi ke grup jikalau beda!
                    </h3>
                  </li>
                  <li>Pembeli login akun Gmail dengan memasukkan alamat email dan kata sandi yang diberikan Penjual</li>
                  <li>Jika sudah login, Pembeli amankan akun Gmail; ganti kata sandi, dll</li>
                </ul>
              </li>

              <li>
                Langkah terakhir yang harus dilakukan Pembeli yaitu ganti kata sandi Akun Moonton; Profil Akun &gt;
                Pengaturan Akun &gt; Ganti Akun &gt; Akun Moonton &gt; Lupa Kata Sandi? &gt; Masukkan alamat email &gt;
                Cek akun Gmail akan ada email berisi link &gt; Klik link dan ganti kata sandi baru.
              </li>

              <li>
                Penjual kirim bukti record Log Out Akun Gmail (Google) di perangkat dan record ganti akun ML-nya agar
                tidak nabrak.
              </li>
            </ol>
          </div>
        </Accordion>

        {/* WARNING BOX */}
        <div className="bg-yellow-500 text-white text-center p-3 sm:p-4 rounded-xl font-semibold my-8 text-sm sm:text-base">
          JIKA LANGKAH-LANGKAH DI ATAS SUDAH DILAKUKAN, MAKA PEMBELI KONFIRMASI{" "}
          <span className="text-red-800 font-bold"> "DONE" </span>
          DENGAN MENGIRIMKAN SS PROFIL DAN MANAJEMEN PERANGKAT AKUN ML-NYA KE GRUP, SETELAH ITU UANG AKAN DICAIRKAN KE
          PENJUAL.
        </div>

        <h2 className="text-lg sm:text-xl font-bold mt-6">KETERANGAN:</h2>

        <ul className="list-disc ml-6 space-y-3 text-sm sm:text-base">
          <li>
            Apabila Penjual/Pembeli tidak melakukan langkah-langkah sesuai instruksi Admin, maka mereka harus setuju
            dengan keputusan Admin jika ada masalah!
          </li>
          <li>Admin tidak menjamin akun 100% aman walaupun sudah mengikuti tata cara penyerahan akun di atas.</li>
          <li>Admin tidak bertanggung jawab atas masalah apa pun setelah uang dicairkan.</li>
        </ul>

        <p className="text-center text-gray-500 mt-8 text-xs sm:text-sm">© 2025 Wenstein Store</p>
      </div>
    </main>
  )
}

function Accordion({ title, children, index, open, toggle }) {
  const isOpen = open === index
  return (
    <div className="mb-4">
      <button
        onClick={() => toggle(index)}
        className="w-full bg-white border border-gray-200 shadow-sm rounded-xl p-3 sm:p-4 flex justify-between items-center hover:bg-gray-100 transition"
      >
        <span className="font-semibold text-sm sm:text-base text-gray-900">{title}</span>
        <ChevronDown className={`transition-transform flex-shrink-0`} size={20} />
      </button>

      <div className={`transition-all overflow-hidden ${isOpen ? "max-h-[5000px] mt-3" : "max-h-0"}`}>
        <div className="bg-white border border-gray-200 shadow-sm rounded-xl p-3 sm:p-4">{children}</div>
      </div>
    </div>
  )
}
