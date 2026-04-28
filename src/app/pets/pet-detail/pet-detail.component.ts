import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PetService } from '../../services/pet.service';
import { Comment, Pet } from '../../types/interface';
import { KeycloackService } from '../../services/keycloack.service';
import { ReportsService } from '../../services/reports.service';

@Component({
  selector: 'app-pet-detail',
  standalone: false,
  templateUrl: './pet-detail.component.html',
  styleUrl: './pet-detail.component.css'
})
export class PetDetailComponent {
   pet: Pet | undefined;
  newComment = '';
  isSubmitting = false;
    reportReason = '';
  reportDescription = '';
   showReportModal = false;

  constructor(
    private route: ActivatedRoute,
    private petService: PetService,
    private keyCloakService: KeycloackService,
    private reportService: ReportsService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.pet = this.petService.getPetById(id);
  }

 submitReport(): void {
    
    this.reportService.createReport({
      type: 'pet',
      itemId: this.pet!.id,
      itemTitle: this.pet!.name,
      reporterId: parseInt( this.keyCloakService.profile!.id),
      reporterName: this.keyCloakService.profile?.firstName + ' ' + this.keyCloakService.profile?.lastName,
      reason: this.reportReason,
      description: this.reportDescription
    });
    this.showReportModal = false;
    this.reportReason = '';
    this.reportDescription = '';
  }

  likePet(): void {
      this.petService.likePet(this.pet!.id);
    
  }

  addComment(): void {
    
    this.isSubmitting = true;
    
    const comment: Comment = {
      id: Date.now(),
      userId:  parseInt( this.keyCloakService.profile!.id),
      userName: this.keyCloakService.profile?.firstName + ' ' + this.keyCloakService.profile?.lastName,
      content: this.newComment,
      datePosted: new Date()
    };
    
    this.petService.addComment(this.pet!.id, comment);
    this.newComment = '';
    this.isSubmitting = false;
}
}
