let dataKaryawan = [
    { id: 1, nama: "Jungkook", jabatan: "Manager", gaji: 15000000 },
    { id: 2, nama: "Lisa", jabatan: "Sekretaris", gaji: 25000000 }
];
let nextId = 3;

const dataList = document.getElementById('data-list');
const formKaryawan = document.getElementById('form-karyawan');
const editModal = document.getElementById('edit-modal');
const formEditKaryawan = document.getElementById('form-edit-karyawan');
const closeBtn = document.querySelector('.close-btn');

function renderTable() {
    dataList.innerHTML = '';

    if (dataKaryawan.length === 0) {
        dataList.innerHTML = '<tr><td colspan="5" style="text-align: center;">Tidak ada data karyawan.</td></tr>';
        return;
    }

    dataKaryawan.forEach(karyawan => {
        const row = dataList.insertRow();
        
        row.innerHTML = `
            <td>${karyawan.id}</td>
            <td>${karyawan.nama}</td>
            <td>${karyawan.jabatan}</td>
            <td>Rp${karyawan.gaji.toLocaleString('id-ID')}</td>
            <td>
                <button class="btn btn-success" onclick="openEditModal(${karyawan.id})">Edit</button>
                <button class="btn btn-danger" onclick="deleteData(${karyawan.id})">Hapus</button>
            </td>
        `;
    });
}


formKaryawan.addEventListener('submit', function(e) {
    e.preventDefault();

    const nama = document.getElementById('nama').value;
    const jabatan = document.getElementById('jabatan').value;
    const gaji = parseInt(document.getElementById('gaji').value);
    
    if (nama && jabatan && gaji) {
        const newKaryawan = {
            id: nextId++,
            nama: nama,
            jabatan: jabatan,
            gaji: gaji,
        };

        dataKaryawan.push(newKaryawan);
        formKaryawan.reset();
        renderTable();
    } else {
        alert("Semua field harus diisi!");
    }
});


function deleteData(id) {
    if (confirm("Apakah Anda yakin ingin menghapus data ini?")) {
        dataKaryawan = dataKaryawan.filter(karyawan => karyawan.id !== id);
        renderTable();
    }
}

function openEditModal(id) {
    const karyawan = dataKaryawan.find(k => k.id === id); // Cari objek di array
    
    if (karyawan) {
        document.getElementById('edit-id').value = karyawan.id;
        document.getElementById('edit-nama').value = karyawan.nama;
        document.getElementById('edit-jabatan').value = karyawan.jabatan;
        document.getElementById('edit-gaji').value = karyawan.gaji;
        
        editModal.style.display = 'block';
    }
}

formEditKaryawan.addEventListener('submit', function(e) {
    e.preventDefault();

    const id = parseInt(document.getElementById('edit-id').value);
    const nama = document.getElementById('edit-nama').value;
    const jabatan = document.getElementById('edit-jabatan').value;
    const gaji = parseInt(document.getElementById('edit-gaji').value);

    const index = dataKaryawan.findIndex(k => k.id === id);

    if (index !== -1) {
        dataKaryawan[index].nama = nama;
        dataKaryawan[index].jabatan = jabatan;
        dataKaryawan[index].gaji = gaji;

        editModal.style.display = 'none';
        renderTable();
    }
});


closeBtn.onclick = function() {
    editModal.style.display = 'none';
}

window.onclick = function(event) {
    if (event.target == editModal) {
        editModal.style.display = 'none';
    }
}
