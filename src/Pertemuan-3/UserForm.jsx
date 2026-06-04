import InputField from "./components/InputField.jsx"; 

export default function UserForm() {
  return (
    <div className="flex flex-col items-center justify-center m-5 p-5 bg-gray-100">
      <div className="bg-white p-6 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-semibold text-center mb-4">Tambah User</h2>
        
        <InputField 
          label="Nama" 
          type="text" 
          placeholder="Masukkan Nama" 
        />

        <InputField 
          label="Email" 
          type="email" 
          placeholder="Masukkan Email" 
        />

        <InputField 
          label="Tanggal Lahir" 
          type="date" 
          placeholder="Masukkan Tanggal Lahir" 
        />

        <button className="w-full bg-green-500 hover:bg-green-600 text-white p-2 rounded mt-2 transition">
          Simpan
        </button>
      </div>
    </div>
  );
}

