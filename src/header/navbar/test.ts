<p-toast></p-toast>

<div class="form-container">
  <form *ngIf="pageSelected === 'Best Practice'" (ngSubmit)="submitForm()" class="content-form">
      <div class="form-group">
        <label class="form-label">Name <span class="required">*</span></label>
        <input
          pInputText
          type="text"
          [(ngModel)]="formData.name"
          name="name"
          placeholder="Enter name"
          class="w-full"
        />
      </div>

      <div class="form-group">
        <label class="form-label">Level of Implementation <span class="required">*</span></label>
        <div class="radio-group">
          <div *ngFor="let level of (implementationLevels || [])" class="radio-option">
            <input 
              type="radio" 
              [id]="'level-' + level.value" 
              [value]="level.value" 
              [(ngModel)]="formData.levelOfImplementation"
              name="levelOfImplementation"
              class="radio-input"
              (change)="onLevelOfImplementationChange()"
            >
            <label [for]="'level-' + level.value" class="radio-label">{{ level.label }}</label>
          </div>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">
          Countries
          <span class="required" *ngIf="formData.levelOfImplementation?.toLowerCase() === 'international'">*</span>
        </label>
        <p-select 
          [options]="countries" 
          [(ngModel)]="formData.countries"
          name="countries"
          placeholder="Select Countries"
          optionLabel="label"
          optionValue="value"
          [styleClass]="'w-full'"
          [disabled]="formData.levelOfImplementation.toLowerCase() !== 'international'"
          [filter]="true"
          filterBy="label"
          [filterPlaceholder]="'Search countries...'"
        >
          <ng-template pTemplate="item" let-option>
            <div [pTooltip]="option.label" tooltipPosition="right" [escape]="false" class="dropdown-item-truncated">
              {{ option.label }}
            </div>
          </ng-template>
        </p-select>
      </div>

      <div class="form-group">
        <label class="form-label">
          State 
          <span class="required" *ngIf="formData.levelOfImplementation.toLowerCase() === 'domestic' && formData.countries === 'India'">*</span>
        </label>
        <p-select 
          [options]="states" 
          [(ngModel)]="formData.state"
          name="state"
          placeholder="Select State"
          optionLabel="label"
          optionValue="value"
          [styleClass]="'w-full'"
          [disabled]="formData.levelOfImplementation.toLowerCase() !== 'domestic' || formData.countries !== 'India'"
          [filter]="true"
          filterBy="label"
          [filterPlaceholder]="'Search states...'"
        >
          <ng-template pTemplate="item" let-option>
            <div [pTooltip]="option.label" tooltipPosition="right" [escape]="false" class="dropdown-item-truncated">
              {{ option.label }}
            </div>
          </ng-template>
        </p-select>
      </div>

      <div class="form-group">
        <label class="form-label">
          Districts 
          <span class="required" *ngIf="formData.state === 'Tamil Nadu' && formData.levelOfImplementation.toLowerCase() !== 'international'">*</span>
        </label>
        <p-select 
          [options]="districts" 
          [(ngModel)]="formData.district"
          name="district"
          placeholder="Select District"
          optionLabel="label"
          optionValue="value"
          [styleClass]="'w-full'"
          [disabled]="formData.state !== 'Tamil Nadu' || formData.levelOfImplementation.toLowerCase() === 'international'"
          [filter]="true"
          filterBy="label"
          [filterPlaceholder]="'Search districts...'"
        >
          <ng-template pTemplate="item" let-option>
            <div [pTooltip]="option.label" tooltipPosition="right" [escape]="false" class="dropdown-item-truncated">
              {{ option.label }}
            </div>
          </ng-template>
        </p-select>
      </div>
      <div class="form-group">
        <label class="form-label">Sector <span class="required">*</span></label>
        <p-select 
          [options]="sectors" 
          [(ngModel)]="formData.sectors"
          name="sectors"
          placeholder="Select Sectors"
          optionLabel="label"
          optionValue="value"
          [styleClass]="'w-full'"
          [filter]="true"
          filterBy="label"
          (onChange)="onSectorsChange()"
        >
          <ng-template pTemplate="item" let-option>
            <div [pTooltip]="option.label" tooltipPosition="right" [escape]="false" class="dropdown-item-truncated">
              {{ option.label }}
            </div>
          </ng-template>
        </p-select>
      </div>

      <div class="form-group">
        <label class="form-label">Sub-Sectors <span class="required" *ngIf="formData.sectors">*</span></label>
        <p-select 
          [options]="subSectors" 
          [(ngModel)]="formData.subSectors"
          name="subSectors"
          placeholder="Select Sub-Sectors"
          optionLabel="label"
          optionValue="value"
          [styleClass]="'w-full'"
          [filter]="true"
          filterBy="label"
          [disabled]="!formData.sectors"
        >
          <ng-template pTemplate="item" let-option>
            <div [pTooltip]="option.label" tooltipPosition="right" [escape]="false" class="dropdown-item-truncated">
              {{ option.label }}
            </div>
          </ng-template>
        </p-select>
      </div>

      <div class="form-group">
        <label class="form-label">Cross-cutting Themes <span class="required">*</span></label>
        <p-select 
          [options]="themes" 
          [(ngModel)]="formData.crossCuttingThemes"
          name="crossCuttingThemes"
          placeholder="Select Cross-cutting Themes"
          optionLabel="label"
          optionValue="value"
          [styleClass]="'w-full'"
          [filter]="true"
          filterBy="label"
          [filterPlaceholder]="'Search themes...'"
        >
          <ng-template pTemplate="item" let-option>
            <div [pTooltip]="option.label" tooltipPosition="right" [escape]="false" class="dropdown-item-truncated">
              {{ option.label }}
            </div>
          </ng-template>
        </p-select>
      </div>

      <div class="form-group">
        <label class="form-label">SDG <span class="required">*</span></label>
        <p-multiselect
          [options]="sdgGoalOptions"
          [(ngModel)]="formData.sdg"
          name="sdg"
          placeholder="Select SDG"
          optionLabel="label"
          optionValue="label"
          [styleClass]="'w-full'"
          [filter]="true"
          filterBy="label"
          [filterPlaceHolder]="'Search SDG...'"
          display="chip"
        ></p-multiselect>
      </div>

      <div class="form-group">
        <label class="form-label">Description <span class="required">*</span></label>
        <div class="char-count" [class.char-count-error]="getWordCount() > 200">
          {{ getWordCount() }} / 200 words
          <span *ngIf="getWordCount() > 200" class="error-text"> (Exceeds limit by {{ getWordCount() - 200 }} words)</span>
        </div>
        <textarea 
          pTextarea
          [(ngModel)]="formData.description"
          name="description"
          placeholder="Enter description"
          [rows]="5"
          class="w-full"
          [class.textarea-error]="getWordCount() > 200"
        ></textarea>
      </div>


      <div class="form-group">
        <label class="form-label">Attach Image <span class="required">*</span></label>
        <div class="file-upload-area">
          <div *ngIf="!imagePreview" class="upload-placeholder">
            <i class="pi pi-image"></i>
            <p>Click to upload image</p>
            <small>PNG, JPG, GIF up to 10MB (Only 1 image allowed)</small>
            <input 
              type="file" 
              #imageInput
              (change)="onImageSelect($event)"
              accept="image/*"
              class="file-input"
            >
          </div>
          <div *ngIf="imagePreview" class="image-preview">
            <img [src]="imagePreview" alt="Preview">
            <button type="button" class="remove-btn" (click)="removeImage()">
              <i class="pi pi-times"></i>
            </button>
          </div>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Upload File <span class="required">*</span></label>
        <div class="file-upload-area">
          <div *ngIf="!uploadedFileName" class="upload-placeholder">
            <i class="pi pi-file"></i>
            <p>Click to upload document</p>
            <small>PDF up to 50MB</small>
            <input 
              type="file" 
              #fileInput
              (change)="onFileSelect($event)"
              accept=".pdf"
              class="file-input"
            >
          </div>
          <div *ngIf="uploadedFileName" class="file-info">
            <i class="pi pi-file"></i>
            <span>{{ uploadedFileName }}</span>
            <button type="button" class="remove-btn" (click)="removeFile()">
              <i class="pi pi-times"></i>
            </button>
          </div>
        </div>
      </div>

      <div class="form-actions">
        <button type="button" class="btn-cancel" (click)="closeDialog()">
          <i class="pi pi-times"></i>
          <span>Cancel</span>
        </button>
        <button type="button" class="btn-reset" (click)="resetForm()">
          <i class="pi pi-refresh"></i>
          <span>Reset</span>
        </button>
        <button type="submit" class="btn-submit">
          <i class="pi pi-check"></i>
          <span>Submit</span>
        </button>
      </div>
    </form>
  </div>


  <div class="form-container">
  <form *ngIf="pageSelected === 'policy'" (ngSubmit)="submitPolicyForm()" class="content-form">
      <div class="form-group">
        <label class="form-label">Policy Name <span class="required">*</span></label>
        <input
          pInputText
          type="text"
          [(ngModel)]="policyFormData.name"
          name="policyName"
          placeholder="Enter policy name"
          class="w-full"
        />
      </div>

      <div class="form-group">
        <label class="form-label">Type <span class="required">*</span></label>
        <div class="radio-group">
          <div class="radio-option">
            <input 
              type="radio" 
              id="label-policy" 
              value="policy" 
              [(ngModel)]="policyFormData.policyLabel"
              name="policyLabel"
              class="radio-input"
            >
            <label for="label-policy" class="radio-label">Policy</label>
          </div>
          <div class="radio-option">
            <input 
              type="radio" 
              id="label-policy-note" 
              value="policy-note" 
              [(ngModel)]="policyFormData.policyLabel"
              name="policyLabel"
              class="radio-input"
            >
            <label for="label-policy-note" class="radio-label">Policy Note</label>
          </div>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Department <span class="required">*</span></label>
        <p-select 
          [options]="departmentOptions" 
          [(ngModel)]="policyFormData.department"
          name="department"
          placeholder="Select Department"
          optionLabel="label"
          optionValue="value"
          [styleClass]="'w-full'"
          [filter]="true"
          filterBy="label"
          [filterPlaceholder]="'Search department...'"
        ></p-select>
      </div>

      <div class="form-group">
        <label class="form-label">Sector <span class="required">*</span></label>
        <p-select 
          [options]="sectors" 
          [(ngModel)]="policyFormData.sectors"
          name="sectors"
          placeholder="Select Sectors"
          optionLabel="label"
          optionValue="value"
          [styleClass]="'w-full'"
          [filter]="true"
          filterBy="label"
        ></p-select>
      </div>

      <div class="form-group">
        <label class="form-label">Year <span class="required">*</span></label>
        <p-select 
          [options]="yearOptions" 
          [(ngModel)]="policyFormData.year"
          name="year"
          placeholder="Select Year"
          optionLabel="label"
          optionValue="value"
          [styleClass]="'w-full'"
          [filter]="true"
          filterBy="label"
        ></p-select>
      </div>

      <div class="form-group">
        <label class="form-label">Description</label>
        <div class="char-count" [class.char-count-error]="getWordCount() > 300">
          {{ getWordCount() }} / 300 words
          <span *ngIf="getWordCount() > 300" class="error-text"> (Exceeds limit by {{ getWordCount() - 300 }} words)</span>
        </div>
        <textarea 
          pTextarea
          [(ngModel)]="policyFormData.description"
          name="description"
          placeholder="Enter policy description"
          [rows]="5"
          class="w-full"
          [class.textarea-error]="getWordCount() > 200"
        ></textarea>
      </div>

      <div class="form-group">
        <label class="form-label">Attach Image <span class="required">*</span></label>
        <div class="file-upload-area">
          <div *ngIf="!imagePreview" class="upload-placeholder">
            <i class="pi pi-image"></i>
            <p>Click to upload image</p>
            <small>PNG, JPG, GIF up to 10MB (Only 1 image allowed)</small>
            <input 
              type="file" 
              #imageInput
              (change)="onImageSelect($event)"
              accept="image/*"
              class="file-input"
            >
          </div>
          <div *ngIf="imagePreview" class="image-preview">
            <img [src]="imagePreview" alt="Preview">
            <button type="button" class="remove-btn" (click)="removeImage()">
              <i class="pi pi-times"></i>
            </button>
          </div>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">
          <span *ngIf="policyFormData.policyLabel === 'policy'">Upload Policy</span>
          <span *ngIf="policyFormData.policyLabel === 'policy-note'">Upload Policy Note</span>
          <span *ngIf="!policyFormData.policyLabel">Upload File</span>
          <span class="required">*</span>
        </label>
        <div class="file-upload-area">
          <div *ngIf="!uploadedFileName" class="upload-placeholder">
            <i class="pi pi-file"></i>
            <p>Click to upload document</p>
            <small>PDF up to 50MB</small>
            <input 
              type="file" 
              #fileInput
              (change)="onFileSelect($event)"
              accept=".pdf"
              class="file-input"
            >
          </div>
          <div *ngIf="uploadedFileName" class="file-info">
            <i class="pi pi-file"></i>
            <span>{{ uploadedFileName }}</span>
            <button type="button" class="remove-btn" (click)="removeFile()">
              <i class="pi pi-times"></i>
            </button>
          </div>
        </div>
      </div>

      <div class="form-group">
        <label class="form-label">Upload: Policy Brief</label>
        <div class="file-upload-area">
          <div *ngIf="!uploadedPolicyBriefFileName" class="upload-placeholder">
            <i class="pi pi-file"></i>
            <p>Click to upload policy brief</p>
            <small>PDF up to 50MB</small>
            <input 
              type="file" 
              #policyBriefInput
              (change)="onPolicyBriefSelect($event)"
              accept=".pdf"
              class="file-input"
            >
          </div>
          <div *ngIf="uploadedPolicyBriefFileName" class="file-info">
            <i class="pi pi-file"></i>
            <span>{{ uploadedPolicyBriefFileName }}</span>
            <button type="button" class="remove-btn" (click)="removePolicyBrief()">
              <i class="pi pi-times"></i>
            </button>
          </div>
        </div>
      </div>

      <div class="form-actions">
        <button type="button" class="btn-cancel" (click)="closeDialog()">
          <i class="pi pi-times"></i>
          <span>Cancel</span>
        </button>
        <button type="button" class="btn-reset" (click)="resetForm()">
          <i class="pi pi-refresh"></i>
          <span>Reset</span>
        </button>
        <button type="submit" class="btn-submit">
          <i class="pi pi-check"></i>
          <span>Submit</span>
        </button>
      </div>
    </form>
  </div>


  <div class="form-container">
  <form *ngIf="pageSelected === 'data'" (ngSubmit)="submitDataForm()" class="content-form">
      <div class="form-group">
        <label class="form-label">Name <span class="required">*</span></label>
        <input
          pInputText
          type="text"
          [(ngModel)]="dataFormData.name"
          name="dataName"
          placeholder="Enter name"
          class="w-full"
        />
      </div>

      <div class="form-group">
        <label class="form-label">Sector <span class="required">*</span></label>
        <p-select
          [options]="sectors"
          [(ngModel)]="dataFormData.sectors"
          name="dataSectors"
          placeholder="Select Sector"
          optionLabel="label"
          optionValue="value"
          [styleClass]="'w-full'"
          [filter]="true"
          filterBy="label"
        ></p-select>
      </div>

      <div class="form-group">
        <label class="form-label">Description <span class="required">*</span></label>
        <textarea
          pTextarea
          [(ngModel)]="dataFormData.description"
          name="dataDescription"
          placeholder="Enter description"
          [rows]="5"
          class="w-full"
        ></textarea>
      </div>

      <div class="form-group">
        <label class="form-label">Upload File <span class="required">*</span></label>
        <div class="file-upload-area">
          <div *ngIf="!uploadedDataFileName" class="upload-placeholder">
            <i class="pi pi-file"></i>
            <p>Click to upload CSV/Excel</p>
            <small>CSV, XLS, XLSX up to 50MB</small>
            <input
              type="file"
              #dataFileInput
              (change)="onDataFileSelect($event)"
              accept=".csv,.xls,.xlsx"
              class="file-input"
            >
          </div>
          <div *ngIf="uploadedDataFileName" class="file-info">
            <i class="pi pi-file"></i>
            <span>{{ uploadedDataFileName }}</span>
            <button type="button" class="remove-btn" (click)="removeDataFile()">
              <i class="pi pi-times"></i>
            </button>
          </div>
        </div>
      </div>

      <div class="form-actions">
        <button type="button" class="btn-cancel" (click)="closeDialog()">
          <i class="pi pi-times"></i>
          <span>Cancel</span>
        </button>
        <button type="button" class="btn-reset" (click)="resetForm()">
          <i class="pi pi-refresh"></i>
          <span>Reset</span>
        </button>
        <button type="submit" class="btn-submit">
          <i class="pi pi-check"></i>
          <span>Submit</span>
        </button>
      </div>
    </form>
  </div>


.form-container {
  padding: 1.5rem;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
}

.content-form {
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.form-label {
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--tn-text, #2c3e50);
  letter-spacing: 0.3px;
  display: flex;
  align-items: center;
  gap: 0.5rem;

  .required {
    color: var(--tn-error, #e74c3c);
    margin-left: 0.25rem;
  }

  .checkbox-input {
    width: 18px;
    height: 18px;
    cursor: pointer;
    accent-color: var(--tn-primary, #143D60);
  }
}

/* Radio Button Group */
.radio-group {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 1rem;

  .radio-option {
    display: flex;
    align-items: center;
    gap: 0.5rem;

    .radio-input {
      appearance: none;
      -webkit-appearance: none;
      width: 18px;
      height: 18px;
      border: 2px solid #cbd5e0;
      border-radius: 50%;
      cursor: pointer;
      transition: all 0.3s ease;
      position: relative;

      &:checked {
        border-color: #667eea;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

        &::after {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 6px;
          height: 6px;
          background: white;
          border-radius: 50%;
        }
      }

      &:hover {
        border-color: #667eea;
        box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
      }
    }

    .radio-label {
      font-size: 0.9rem;
      color: #4a5568;
      cursor: pointer;
      user-select: none;
      transition: color 0.2s ease;

      &:hover {
        color: #2d3748;
      }
    }
  }
}

/* File Upload Area */
.file-upload-area {
  border: 2px dashed #cbd5e0;
  border-radius: 8px;
  padding: 1.5rem;
  transition: all 0.3s ease;
  cursor: pointer;
  position: relative;
  min-height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    border-color: #667eea;
    background: rgba(102, 126, 234, 0.05);
  }

  .upload-placeholder {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
    cursor: pointer;
    width: 100%;

    i {
      font-size: 2rem;
      color: #667eea;
    }

    p {
      font-size: 0.95rem;
      font-weight: 600;
      color: #2d3748;
      margin: 0;
    }

    small {
      font-size: 0.8rem;
      color: #718096;
    }

    .file-input {
      position: absolute;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      opacity: 0;
      cursor: pointer;
    }
  }

  .image-preview {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 200px;

    img {
      max-width: 100%;
      max-height: 100%;
      border-radius: 6px;
      object-fit: contain;
    }

    .remove-btn {
      position: absolute;
      top: -12px;
      right: -12px;
      width: 32px;
      height: 32px;
      border-radius: 50%;
      background: #e53e3e;
      color: white;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      font-size: 0.8rem;

      &:hover {
        background: #c53030;
        transform: scale(1.1);
      }
    }
  }

  .file-info {
    display: flex;
    align-items: center;
    gap: 1rem;
    width: 100%;
    padding: 0.75rem 1rem;
    background: #f7fafc;
    border-radius: 6px;

    i {
      font-size: 1.5rem;
      color: #667eea;
      min-width: 24px;
    }

    span {
      flex: 1;
      font-size: 0.9rem;
      color: #2d3748;
      font-weight: 500;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .remove-btn {
      background: #e53e3e;
      color: white;
      border: none;
      width: 28px;
      height: 28px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      font-size: 0.75rem;

      &:hover {
        background: #c53030;
        transform: scale(1.05);
      }
    }
  }
}

/* Form Actions */
.form-actions {
  display: flex;
  gap: 1rem;
  justify-content: flex-end;
  margin-top: 1rem;
  padding-top: 1rem;
  border-top: 1px solid #e2e8f0;

  button {
    padding: 0.75rem 1.5rem;
    border: none;
    border-radius: 8px;
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    i {
      font-size: 0.9rem;
    }
  }

  .btn-cancel {
    background: #e2e8f0;
    color: #2d3748;

    &:hover {
      background: #cbd5e0;
      transform: translateY(-2px);
    }
  }

  .btn-reset {
    background: #edf2f7;
    color: #4a5568;
    border: 1px solid #cbd5e0;

    &:hover {
      background: #e2e8f0;
      transform: translateY(-2px);
    }
  }

  .btn-submit {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);

    &:hover {
      box-shadow: 0 6px 16px rgba(102, 126, 234, 0.4);
      transform: translateY(-2px);
    }

    &:active {
      transform: translateY(0);
    }
  }
}

/* PrimeNG Overrides */
::ng-deep {
  .p-dropdown,
  .p-multiselect {
    width: 100% !important;

    .p-dropdown-trigger {
      background: white;
      border-color: #cbd5e0;
    }
  }

  .p-dropdown:not(.p-disabled):hover,
  .p-multiselect:not(.p-disabled):hover {
    border-color: #667eea;
  }

  .p-focus .p-dropdown-trigger,
  .p-focus .p-multiselect-trigger {
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }

  .p-multiselect-chip {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
  }

  .p-multiselect-chip-remove-icon {
    color: white;
  }

  // Make the dropdown panel wider and scrollable (vertical and horizontal)
  .p-dropdown-panel, .p-multiselect-panel {
    min-width: 400px !important;
    max-width: 600px !important;
    max-height: 320px !important;
    overflow-y: auto !important;
    overflow-x: auto !important;
  }

  // Ensure dropdown panel is always positioned relative to its parent
  .p-dropdown {
    position: relative !important;
  }
  .p-dropdown-panel, .p-multiselect-panel {
    position: absolute !important;
    left: 0 !important;
    top: 100% !important;
    z-index: 9999 !important;
  }

  // Add gap for p-dialog on small screens
  .p-dialog {
    margin-left: 5px !important;
    margin-right: 5px !important;
    width: calc(50vw - 16px) !important;
    max-width: 100vw !important;
    box-sizing: border-box;
  }
}

/* Character Count Display */
.char-count {
  font-size: 0.85rem;
  color: var(--tn-text-light, #7f8c8d);
  margin-bottom: 0.25rem;
  text-align: right;
  
  &.char-count-error {
    color: var(--tn-error, #e74c3c);
    font-weight: 600;
  }
  
  .error-text {
    display: block;
    margin-top: 0.25rem;
    font-size: 0.8rem;
  }
}

/* Textarea Error State */
textarea.textarea-error {
  border-color: var(--tn-error, #e74c3c) !important;
  background-color: rgba(231, 76, 60, 0.05) !important;
  
  &:focus {
    box-shadow: 0 0 0 0.2rem rgba(231, 76, 60, 0.25) !important;
  }
}

/* Dropdown Option Truncation with Tooltip */
:host ::ng-deep {
  .p-select-label,
  .p-select-item {
    max-width: 100%;
  }

  // Style for dropdown items to show ellipsis
  .p-select-items-wrapper .p-select-item {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 100%;
  }

  // Style the item container with ellipsis
  .dropdown-item-truncated {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 100%;
    display: block;
  }

  // Tooltip styling
  .p-tooltip {
    max-width: 400px;
  }

  .p-tooltip-text {
    word-break: break-word;
    overflow-wrap: break-word;
  }

  // Add max-width for p-dialog
  .p-dialog {
    max-width: 480px !important;
    width: 100%;
    margin-left: auto;
    margin-right: auto;
    box-sizing: border-box;
  }
}

@media (max-width: 600px) {
  :host ::ng-deep .p-dialog {
    max-width: 96vw !important;
    width: 92vw !important;
  }
}

/* Responsive Design */
@media (max-width: 900px) {
  .form-container {
    padding: 0.5rem;
  }
  .content-form {
    gap: 0.75rem;
  }
  .form-group {
    gap: 0.25rem;
  }
  .form-label {
    font-size: 0.9rem;
  }
  .radio-group {
    grid-template-columns: 1fr;
    gap: 0.5rem;
  }
  .form-actions {
    flex-direction: column;
    gap: 0.5rem;
    button {
      width: 100%;
      justify-content: center;
    }
  }
  .file-upload-area {
    padding: 0.75rem;
    min-height: 80px;
  }
  .image-preview {
    height: 120px;
  }
  textarea, input[type="text"], input[type="file"] {
    font-size: 0.95rem;
  }
}

@media (max-width: 600px) {
  .form-container {
    padding: 0.25rem;
  }
  .content-form {
    gap: 0.5rem;
  }
  .form-label {
    font-size: 0.85rem;
  }
  .form-group {
    gap: 0.15rem;
  }
  .file-upload-area {
    padding: 0.5rem;
    min-height: 60px;
  }
  .image-preview {
    height: 80px;
  }
  textarea, input[type="text"], input[type="file"] {
    font-size: 0.9rem;
  }

  // Add responsive styles for p-dialog
  :host ::ng-deep .p-dialog {
    margin-left: 4vw !important;
    margin-right: 4vw !important;
    width: 92vw !important;
    max-width: 96vw !important;
  }
}

/* Ultra-responsive tweaks for very small devices */
@media (max-width: 400px) {
  .form-container {
    padding: 0.05rem;
    min-width: 0;
    width: 100vw;
    box-sizing: border-box;
  }
  .content-form {
    gap: 0.2rem;
    min-width: 0;
    width: 100vw;
  }
  .form-group {
    gap: 0.1rem;
    min-width: 0;
    width: 100vw;
  }
  .form-label {
    font-size: 0.75rem;
    word-break: break-word;
  }
  .p-dropdown, .p-multiselect {
    min-width: 0 !important;
    width: 100vw !important;
    max-width: 100vw !important;
    box-sizing: border-box;
  }
  .p-dropdown-panel, .p-multiselect-panel {
    min-width: 0 !important;
    width: 100vw !important;
    max-width: 100vw !important;
    left: 0 !important;
    right: 0 !important;
  }
  .dropdown-item-truncated {
    max-width: 90vw;
  }
  textarea, input[type="text"], input[type="file"] {
    font-size: 0.8rem;
    width: 100vw;
    min-width: 0;
    box-sizing: border-box;
  }
  .form-actions button {
    font-size: 0.8rem;
    padding: 0.4rem 0.2rem;
    width: 100vw;
    min-width: 0;
    box-sizing: border-box;
  }
}


fix this and give me the updated files

