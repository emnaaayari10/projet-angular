import { Component, OnInit } from '@angular/core';
import { Pet } from '../../types/interface';
import { PetService } from '../../services/pet.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-pet-create',
  standalone: false,
  templateUrl: './pet-create.component.html',
  styleUrl: './pet-create.component.css'
})
export class PetCreateComponent implements OnInit {

   pet: Partial<Pet> = {
    name: '',
    type: 'dog',
    breed: '',
    age: 1,
    size: 'medium',
    gender: 'male',
    color: '',
    description: '',
    imageUrl: '',
    isVaccinated: false,
    location: '',
    contactEmail: '',
    contactPhone: ''
  };

  isEditing = false;
  isSubmitting = false;
  petId: number | null = null;
  isUploadingImage = false;

  constructor(
    private petService: PetService,
    private router: Router,
    private route: ActivatedRoute
  ){}


  ngOnInit(): void {
    this.petId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.petId) {
      this.isEditing = true;
      const existingPet = this.petService.getPetById(this.petId);
      if (existingPet) {
        this.pet = { ...existingPet };
      }
    }
  }


  onSubmit(): void {
        if (this.isSubmitting) return;

    this.isSubmitting = true;

    if (this.isEditing && this.petId) {
      this.petService.updatePet(this.petId, this.pet as Pet);
    } else {
      this.petService.createPet(this.pet as Pet);
    }

    setTimeout(() => {
      this.isSubmitting = false;
      this.router.navigate(['/admin/pets']);
    }, 500);
  }

  onCancel(): void {
    this.router.navigate(['/admin/pets']);
  }

  onImageFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.isUploadingImage = true;
    
      const reader = new FileReader();
      reader.onload = (e: any) => {
        setTimeout(() => {
          this.pet.imageUrl = e.target.result;
      this.isUploadingImage = false;

        }, 1500); // Simulate upload delay
      };
      reader.readAsDataURL(file);
    }
  }

  removeImage(): void {
    this.pet.imageUrl = '';
  }
}
