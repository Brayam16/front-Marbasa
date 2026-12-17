import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { finalize } from 'rxjs';
import { Account, AuthService } from '../../core/auth.service';
import { PropertiesService, Property, PropertyData, propertyOperations } from '../../core/properties.service';

function emptyForm(): PropertyData {
  return {
    title: '', location: '', price: '', type: '', status: 'Venta', description: '',
    bedrooms: null, bathrooms: null, area: null,
    confidentialityAgreement: null
  };
}

@Component({
  selector: 'app-dashboard-page',
  templateUrl: './dashboard-page.component.html',
  styleUrls: ['./dashboard-page.component.css']
})
export class DashboardPageComponent implements OnInit {
  @ViewChild('imageInput') imageInput?: ElementRef<HTMLInputElement>;
  @ViewChild('pdfInput') pdfInput?: ElementRef<HTMLInputElement>;
  pdfFile?: File;
  pdfError = '';
  publishPdf = false;
  existingPdf?: string;

  readonly operations = propertyOperations.filter(operation => operation !== 'Renta vacacional');
  imageFile?: File;
  existingImage?: string;
  imageError = '';

  get formOperations() {
    return this.form.status === 'Renta vacacional' ? propertyOperations : this.operations;
  }
  account?: Account;
  properties: Property[] = [];
  form = emptyForm();
  folio = '';
  publicPdfUrl = '';
  editingId?: string;
  deleteCandidate?: Property;
  checkingAccount = true;
  loading = false;
  busy = false;
  error = '';
  message = '';

  constructor(private auth: AuthService, private catalog: PropertiesService) {}

  ngOnInit(): void {
    if (!this.auth.authorization['Authorization']) {
      this.checkingAccount = false;
      return;
    }
    this.auth.profile().pipe(finalize(() => this.checkingAccount = false)).subscribe({
      next: ({ user }) => {
        this.account = user;
        if (user.role === 'admin') this.loadProperties();
      },
      error: error => {
        this.error = error.status === 401 ? 'La sesión expiró. Vuelve a iniciar sesión.' : 'No se pudo verificar tu sesión.';
      }
    });
  }

  loadProperties(): void {
    this.loading = true;
    this.error = '';
    this.catalog.list().pipe(finalize(() => this.loading = false)).subscribe({
      next: properties => this.properties = properties,
      error: () => this.error = 'No se pudieron cargar las propiedades.'
    });
  }

  edit(property: Property): void {
    const { id, image, confidentialityAgreement, title, location, price, type, status,
      description, bedrooms, bathrooms, area } = property;
    const fields = { title, location, price, type, status, description, bedrooms, bathrooms, area, confidentialityAgreement };
    this.clearImage();
    this.existingImage = image;
    this.editingId = id;
    this.form = fields;
    this.folio = fields.confidentialityAgreement?.folio ?? '';
    this.clearPdf();
    this.existingPdf = confidentialityAgreement?.publicDraftPdfUrl;
    this.publicPdfUrl = property.hasManagedAgreement ? '' : this.existingPdf ?? '';
    this.deleteCandidate = undefined;
    this.message = '';
    this.error = '';
    document.getElementById('property-title')?.focus();
  }

  selectImage(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    this.imageFile = undefined;
    this.imageError = '';
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) {
      this.imageError = 'Selecciona una imagen JPG, PNG o WebP de hasta 5 MB.';
      input.value = '';
      return;
    }
    this.imageFile = file;
  }

  private clearImage(): void {
    this.imageFile = undefined;
    this.imageError = '';
    this.existingImage = undefined;
    if (this.imageInput) this.imageInput.nativeElement.value = '';
  }

  selectPdf(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    this.publishPdf = false;
    this.pdfError = '';
    this.pdfFile = undefined;
    if (!file) return;
    if (!/\.pdf$/i.test(file.name) || file.size > 5 * 1024 * 1024) {
      this.pdfError = 'Selecciona un PDF de hasta 5 MB.';
      input.value = '';
      return;
    }
    this.pdfFile = file;
  }

  private clearPdf(): void {
    this.pdfFile = undefined;
    this.pdfError = '';
    this.publishPdf = false;
    this.existingPdf = undefined;
    if (this.pdfInput) this.pdfInput.nativeElement.value = '';
  }

  resetForm(): void {
    this.clearPdf();
    this.clearImage();
    this.form = emptyForm();
    this.folio = '';
    this.publicPdfUrl = '';
    this.editingId = undefined;
  }

  save(): void {
    if (this.busy || this.imageError || this.pdfError || (this.pdfFile && !this.publishPdf)) return;
    this.message = '';
    this.error = '';
    const folio = this.folio.trim();
    const publicDraftPdfUrl = this.publicPdfUrl.trim();
    if (!folio && (publicDraftPdfUrl || this.pdfFile)) {
      this.error = 'Indica el folio del convenio para agregar su PDF.';
      return;
    }

    const data = { ...this.form, confidentialityAgreement: folio ? { folio, publicDraftPdfUrl } : null };
    const editingId = this.editingId;
    const operation = editingId ? this.catalog.update(editingId, data, this.imageFile, this.pdfFile)
      : this.catalog.create(data, this.imageFile, this.pdfFile);
    this.busy = true;
    operation.pipe(finalize(() => this.busy = false)).subscribe({
      next: property => {
        this.properties = editingId
          ? this.properties.map(item => item.id === property.id ? property : item)
          : [property, ...this.properties];
        this.message = editingId ? 'Propiedad actualizada.' : 'Propiedad publicada.';
        this.resetForm();
      },
      error: error => this.error = error.error?.error || 'No se pudo guardar la propiedad.'
    });
  }

  remove(): void {
    if (!this.deleteCandidate || this.busy) return;
    const { id } = this.deleteCandidate;
    this.busy = true;
    this.error = '';
    this.message = '';
    this.catalog.remove(id).pipe(finalize(() => this.busy = false)).subscribe({
      next: () => {
        this.properties = this.properties.filter(property => property.id !== id);
        if (this.editingId === id) this.resetForm();
        this.deleteCandidate = undefined;
        this.message = 'Propiedad eliminada.';
      },
      error: error => this.error = error.error?.error || 'No se pudo eliminar la propiedad.'
    });
  }
}
