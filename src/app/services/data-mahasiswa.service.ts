import { Injectable } from '@angular/core';
import { Preferences } from '@capacitor/preferences';

@Injectable({
  providedIn: 'root'
})
export class DataMahasiswaService {

  private KEY_MAHASISWA = 'data_mahasiswa_app';

  constructor() {}

  // Ambil data
  async getData() {
    const { value } = await Preferences.get({ key: this.KEY_MAHASISWA });
    return value ? JSON.parse(value) : [];
  }

  // Tambah data
  async tambahData(mahasiswaBaru: any) {
    const dataLama = await this.getData();
    mahasiswaBaru.id = Date.now();
    dataLama.push(mahasiswaBaru);

    return await Preferences.set({
      key: this.KEY_MAHASISWA,
      value: JSON.stringify(dataLama)
    });
  }

  // ✅ HAPUS DATA
  async hapusData(id: number) {
    const dataLama = await this.getData();
    const dataBaru = dataLama.filter((mhs: any) => mhs.id !== id);

    return await Preferences.set({
      key: this.KEY_MAHASISWA,
      value: JSON.stringify(dataBaru)
    });
  }

  // ✅ UPDATE DATA
  async updateData(dataBaru: any) {
    const dataLama = await this.getData();

    const index = dataLama.findIndex((mhs: any) => mhs.id === dataBaru.id);
    if (index !== -1) {
      dataLama[index] = dataBaru;
    }

    return await Preferences.set({
      key: this.KEY_MAHASISWA,
      value: JSON.stringify(dataLama)
    });
  }
}
