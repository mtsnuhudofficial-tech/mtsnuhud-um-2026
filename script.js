function mulaiUjian(link) {

  const nama = document.getElementById('nama').value.trim();
  const kelas = document.getElementById('kelas').value;

  if (!nama) {
    alert('Nama lengkap wajib diisi');
    return;
  }

  if (!kelas) {
    alert('Silakan pilih kelas');
    return;
  }

  localStorage.setItem('nama_peserta', nama);
  localStorage.setItem('kelas_peserta', kelas);

  window.open(link, '_blank');
}

function cekJadwal() {

  const now = new Date();

  const jadwal = [
    {
      mulai: new Date('2026-05-09T07:30:00'),
      selesai: new Date('2026-05-09T09:30:00'),
      btn: 'btn1',
      status: 'status1'
    },
    {
      mulai: new Date('2026-05-09T10:00:00'),
      selesai: new Date('2026-05-09T11:30:00'),
      btn: 'btn2',
      status: 'status2'
    },
    {
      mulai: new Date('2026-05-11T07:30:00'),
      selesai: new Date('2026-05-11T09:30:00'),
      btn: 'btn3',
      status: 'status3'
    },
    {
      mulai: new Date('2026-05-11T10:00:00'),
      selesai: new Date('2026-05-11T11:30:00'),
      btn: 'btn4',
      status: 'status4'
    }
  ];

  jadwal.forEach(item => {

    const btn = document.getElementById(item.btn);
    const status = document.getElementById(item.status);

    if (now >= item.mulai && now <= item.selesai) {

      btn.disabled = false;
      btn.innerText = 'Mulai Ujian';

      status.innerText = 'Sedang Berlangsung';
      status.style.background = '#16a34a';

    } else if (now < item.mulai) {

      btn.disabled = true;
      btn.innerText = 'Menunggu Jadwal';

      status.innerText = 'Belum Dimulai';
      status.style.background = '#f59e0b';

    } else {

      btn.disabled = true;
      btn.innerText = 'Ujian Selesai';

      status.innerText = 'Selesai';
      status.style.background = '#64748b';
    }
  });
}

cekJadwal();
setInterval(cekJadwal, 1000);