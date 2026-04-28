import { Injectable } from '@angular/core';
import { Comment, Pet, SortOption } from '../types/interface';
import { BehaviorSubject, map, Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PetService {

    private petsSubject = new BehaviorSubject<Pet[]>(this.getMockPets());

  pets$ = this.petsSubject.asObservable();

  private  getMockPets(): Pet[] {
    return [
  
      {
        id: 1,
        name: 'Bella',
        type: 'dog',
        breed: 'Golden Retriever',
        age: 3,
        size: 'large',
        gender: 'female',
        color: 'Golden',
        description: 'Friendly and energetic dog, great with families.',
        imageUrl: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=800',
        isVaccinated: true,
        location: 'New York, NY',
        contactEmail: 'contact@adoptpets.com',
        contactPhone: '123-456-7890',
        dateAdded: new Date('2024-05-20'),
        likes: 42,
        comments: [
          {
            id: 1,
            userId: 101,
            userName: 'Alice',
            content: 'Bella looks so sweet!',
            datePosted: new Date('2024-05-21')
          },
          {
            id: 2,
            userId: 102,
            userName: 'JohnDoe',
            content: 'Is she still available?',
            datePosted: new Date('2024-05-22')
          }
        ]
      },
      {
        id: 2,
        name: 'Milo',
        type: 'cat',
        breed: 'Siamese',
        age: 2,
        size: 'medium',
        gender: 'male',
        color: 'Cream and Brown',
        description: 'Quiet and cuddly indoor cat.',
        imageUrl: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=800',
        isVaccinated: true,
        location: 'Los Angeles, CA',
        contactEmail: 'info@petfinder.com',
        contactPhone: '987-654-3210',
        dateAdded: new Date('2024-06-01'),
        likes: 30,
        comments: [
          {
            id: 3,
            userId: 103,
            userName: 'CatLover88',
            content: 'I love Siamese cats!',
            datePosted: new Date('2024-06-02')
          }
        ]
      },
      {
        id: 3,
        name: 'Chirpy',
        type: 'bird',
        breed: 'Parakeet',
        age: 1,
        size: 'small',
        gender: 'male',
        color: 'Green and Yellow',
        description: 'Lively and talkative parakeet. Needs attention.',
        imageUrl: 'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=800',
        isVaccinated: false,
        location: 'Austin, TX',
        contactEmail: 'pets@austinrescue.org',
        contactPhone: '555-321-1234',
        dateAdded: new Date('2024-05-15'),
        likes: 15,
        comments: []
      }
    ];

  }




  constructor() { }

  getPets(): Observable<Pet[]> {
     return this.pets$;
  }

  getPetById(id: number): Pet | undefined {
    return this.petsSubject.value.find(pet => pet.id === id);
  }


  getFilteredPets(searchTerm: string = '', sortBy: SortOption = 'newest'): Observable<Pet[]> {
    return this.pets$.pipe(
      map(pets => {
        let filteredPets = pets;

        // Filter by search term
        if (searchTerm) {
          const term = searchTerm.toLowerCase();
          filteredPets = filteredPets.filter(pet =>
            pet.name.toLowerCase().includes(term) ||
            pet.breed.toLowerCase().includes(term) ||
            pet.type.toLowerCase().includes(term) ||
            pet.location.toLowerCase().includes(term) ||
            pet.description.toLowerCase().includes(term)
          );
        }

        // Sort pets
        switch (sortBy) {
          case 'newest':
            filteredPets.sort((a, b) => new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime());
            break;
          case 'most-liked':
            filteredPets.sort((a, b) => b.likes - a.likes);
            break;
        }

        return filteredPets;
      })
    );
  }


createPet(petData: Pet): void {
    const pets = this.petsSubject.value;
    const newPet: Pet = {
      ...petData,
      id: Math.max(...pets.map(p => p.id), 0) + 1,
      dateAdded: new Date(),
      likes: 0,
      comments: [],
    };
    this.petsSubject.next([...pets, newPet]);
  }

updatePet(id: number, petData: Pet): void {
    const pets = this.petsSubject.value;
    const index = pets.findIndex(p => p.id === id);
    if (index !== -1) {
      pets[index] = { ...pets[index], ...petData };
      this.petsSubject.next([...pets]);
    }
  }

  deletePet(id: number): void {
    const pets = this.petsSubject.value;
    const pet = pets.find(p => p.id === id);
    const filteredPets = pets.filter(p => p.id !== id);
    this.petsSubject.next(filteredPets);
  }


  likePet(petId: number): void {
    const pets = this.petsSubject.value;
    const pet = pets.find(p => p.id === petId);
    if (pet) {
      pet.likes++;
      this.petsSubject.next([...pets]);
    }
  }

  addComment(petId: number, comment: Comment): void {
    const pets = this.petsSubject.value;
    const pet = pets.find(p => p.id === petId);
    if (pet) {
      pet.comments.push(comment);
      this.petsSubject.next([...pets]);
    }
  }
}
