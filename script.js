// Array untuk menyimpan data anggota sementara
let members = [];

// Fungsi tampilkan data ke tabel
function showMembers() {
    const tbody = document.getElementById('memberList');
    if (!tbody) return;

    if (members.length === 0) {
        tbody.innerHTML = '<tr><td colspan="3">Belum ada data</td></tr>';
        return;
    }

    let html = '';
    for (let i = 0; i < members.length; i++) {
        html += `<tr>
                    <td>${members[i].nama}</td>
                    <td>${members[i].email}</td>
                    <td>${members[i].bidang}</td>
                 </tr>`;
    }
    tbody.innerHTML = html;
}

// Ambil form jika ada di halaman
const form = document.getElementById('memberForm');
if (form) {
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const nama = document.getElementById('nama').value;
        const email = document.getElementById('email').value;
        const bidang = document.getElementById('bidang').value;

        if (nama === '' || email === '' || bidang === '') {
            alert('Semua field harus diisi!');
            return;
        }

        // Simpan ke array
        members.push({ nama: nama, email: email, bidang: bidang });

        // Reset form
        form.reset();

        // Update tabel
        showMembers();

        alert(`Selamat datang, ${nama}! Data tersimpan.`);
    });
}

// Tampilkan data saat halaman dimuat
showMembers();