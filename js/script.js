// 4. Welcoming speech on Home Page “Hi Name” is use JavaScript for fill the “Name”
document.addEventListener('DOMContentLoaded', function() {
    const userNameElement = document.getElementById('user-name');
    
    // Minta input nama dari user (bisa diganti dengan prompt)
    let userName = prompt("Silakan masukkan Nama Anda untuk sambutan:");
    
    // Jika user menginput nama, ganti isinya
    if (userName) {
        userNameElement.textContent = userName;
    } else {
        // Fallback jika tidak ada input atau user membatalkan (sesuai mockup, defaultnya "Hartl")
        userNameElement.textContent = "Hartl";
    }

    // 5. Validate Form “Message Us” & show value when submit form
    const form = document.getElementById('inquiryForm');
    const outputData = document.getElementById('output-data');

    form.addEventListener('submit', function(event) {
        event.preventDefault(); // Mencegah form dari submit default (reload halaman)
        
        let isValid = true;
        const formData = new FormData(form);
        const data = {};
        
        // Cek validasi sederhana dan kumpulkan data
        for (let pair of formData.entries()) {
            const [key, value] = pair;
            data[key] = value.trim();

            // Contoh Validasi 1: Semua field tidak boleh kosong (Sudah di-handle HTML 'required', tapi bisa diperkuat)
            if (value.trim() === '') {
                isValid = false;
            }
        }
        
        // Contoh Validasi 2: Email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(data['Email'])) {
            alert("Format Email tidak valid.");
            isValid = false;
        }

        // Contoh Validasi 3: Phone Number harus angka
        const phoneRegex = /^[0-9]+$/;
        if (!phoneRegex.test(data['Phone Number'])) {
            alert("Nomor Telepon hanya boleh mengandung angka.");
            isValid = false;
        }


        if (isValid) {
            // Tampilkan nilai di HTML (show value when submit form on the HTML)
            let outputHTML = '<h3>Current Data (From Validation)</h3>';
            outputHTML += `<p><strong>Waktu Submit:</strong> ${new Date().toLocaleString()}</p>`;
            
            // Loop melalui data yang dikumpulkan dan tampilkan
            for (const key in data) {
                // Tampilkan hanya field yang diminta: Name, Email, Phone Number, Message
                if (['Name', 'Email', 'Phone Number', 'Message'].includes(key)) {
                     outputHTML += `<p><strong>${key}:</strong> ${data[key]}</p>`;
                } else if (key === 'Jenis Kelamin') {
                     outputHTML += `<p><strong>Jenis Kelamin:</strong> ${data[key]}</p>`;
                }
            }
            
            outputData.innerHTML = outputHTML;
            alert("Data berhasil divalidasi dan dikirim!");
            // form.reset(); // Opsional: reset form setelah submit
        } else {
             alert("Validasi Gagal: Harap isi semua field dengan benar.");
        }
    });
});