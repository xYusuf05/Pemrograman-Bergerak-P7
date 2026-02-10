import { CommonModule } from '@angular/common';
import { Component, ChangeDetectorRef } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonContent, IonHeader, IonItem, IonLabel, IonList,
  IonTitle, IonToolbar, IonButtons, IonButton,
  IonFab, IonFabButton, IonIcon,
  AlertController, ModalController
} from '@ionic/angular/standalone';

import { addIcons } from 'ionicons';
import { add, trash, create } from 'ionicons/icons';

import { DataMahasiswaService } from '../services/data-mahasiswa.service';
import { EditMahasiswaModal } from '../modal/edit-mahasiswa.modal';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    CommonModule, RouterLink,
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonList, IonItem, IonLabel,
    IonButtons, IonButton,
    IonFab, IonFabButton, IonIcon
  ],
})
export class HomePage {

  dataMahasiswa: any[] = [];

  constructor(
    private dataService: DataMahasiswaService,
    private alertCtrl: AlertController,
    private modalCtrl: ModalController,
    private cdr: ChangeDetectorRef
  ) {
    addIcons({ add, trash, create });
  }

  async ionViewWillEnter() {
    await this.loadData();
  }

  async loadData() {
    this.dataMahasiswa = await this.dataService.getData();
    this.cdr.detectChanges();
  }

  // ✅ KONFIRMASI HAPUS
  async konfirmasiHapus(id: number) {
    const alert = await this.alertCtrl.create({
      header: 'Konfirmasi',
      message: 'Apakah Anda yakin ingin menghapus data ini?',
      buttons: [
        { text: 'No', role: 'cancel' },
        {
          text: 'Yes',
          handler: async () => {
            await this.dataService.hapusData(id);
            await this.loadData();
          }
        }
      ]
    });

    await alert.present();
  }

  // ✅ EDIT (MODAL)
  async editMahasiswa(mhs: any) {
    const modal = await this.modalCtrl.create({
      component: EditMahasiswaModal,
      componentProps: {
        mahasiswa: { ...mhs }
      }
    });

    modal.onDidDismiss().then(async (result) => {
      if (result.data) {
        await this.dataService.updateData(result.data);
        await this.loadData();
      }
    });

    await modal.present();
  }
}
