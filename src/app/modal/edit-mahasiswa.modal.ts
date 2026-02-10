import { Component, Input } from '@angular/core';
import {
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonItem, IonLabel, IonInput, IonSelect, IonSelectOption,
  IonButton, ModalController
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-mahasiswa-modal',
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonHeader, IonTitle, IonToolbar,
    IonItem, IonLabel, IonInput,
    IonSelect, IonSelectOption,
    IonButton
  ],
  template: `
<ion-header>
  <ion-toolbar>
    <ion-title>Edit Mahasiswa</ion-title>
  </ion-toolbar>
</ion-header>

<ion-content class="ion-padding">
  <ion-item>
    <ion-label position="stacked">Nama</ion-label>
    <ion-input [(ngModel)]="mahasiswa.nama"></ion-input>
  </ion-item>

  <ion-item>
    <ion-label position="stacked">Prodi</ion-label>
    <ion-select [(ngModel)]="mahasiswa.jurusan">
        <ion-select-option value="TI">Teknik Informatika</ion-select-option>
        <ion-select-option value="SI">Sistem Informasi</ion-select-option>
        <ion-select-option value="DKV">Desain Komunikasi Visual</ion-select-option>
      </ion-select>
  </ion-item>

  <ion-button expand="block" color="medium" (click)="batal()">Batal</ion-button>
  <ion-button expand="block" color="primary" (click)="simpan()">Simpan</ion-button>
</ion-content>
  `
})
export class EditMahasiswaModal {
  @Input() mahasiswa: any;

  constructor(private modalCtrl: ModalController) {}

  batal() {
    this.modalCtrl.dismiss();
  }

  simpan() {
    this.modalCtrl.dismiss(this.mahasiswa);
  }
}
